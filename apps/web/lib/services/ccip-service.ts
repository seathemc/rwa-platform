import { ethers } from 'ethers'

// Chainlink CCIP Router addresses
export const CCIP_ROUTERS = {
  // Ethereum Sepolia
  11155111: '0x0BF3dE8c5D3e8A2B34D2BEeB17ABfCeBaf363A59',
  // Polygon Mumbai
  80001: '0x1035CabC275068e0F4b745A29CEDf38E13aF41b1',
  // Base Goerli
  84531: '0x80AF2F44ed0469018922c9F483dc5A909862fdc2',
}

// Chain selectors for CCIP
export const CHAIN_SELECTORS = {
  11155111: '16015286601757825753', // Sepolia
  80001: '12532609583862916517', // Mumbai
  84531: '5790810961207155433', // Base Goerli
}

// CCIP Router ABI (simplified)
const CCIP_ROUTER_ABI = [
  'function getFee(uint64 destinationChainSelector, tuple(bytes receiver, bytes data, tuple(address token, uint256 amount)[] tokenAmounts, address feeToken, bytes extraArgs) message) external view returns (uint256 fee)',
  'function ccipSend(uint64 destinationChainSelector, tuple(bytes receiver, bytes data, tuple(address token, uint256 amount)[] tokenAmounts, address feeToken, bytes extraArgs) message) external payable returns (bytes32)',
]

export interface CCIPMessage {
  receiver: string
  data: string
  tokenAmounts: Array<{
    token: string
    amount: bigint
  }>
  feeToken: string
  extraArgs: string
}

export interface CrossChainTransfer {
  from: number
  to: number
  token: string
  amount: string
  receiver: string
  data?: string
}

export class CCIPService {
  private provider: ethers.Provider
  private signer: ethers.Signer

  constructor(signer: ethers.Signer, provider: ethers.Provider) {
    this.signer = signer
    this.provider = provider
  }

  /**
   * Send tokens cross-chain using CCIP
   */
  async sendCrossChain(transfer: CrossChainTransfer): Promise<string> {
    const sourceChainId = transfer.from
    const routerAddress = CCIP_ROUTERS[sourceChainId as keyof typeof CCIP_ROUTERS]

    if (!routerAddress) {
      throw new Error(`CCIP not supported on chain ${sourceChainId}`)
    }

    const destinationSelector = CHAIN_SELECTORS[transfer.to as keyof typeof CHAIN_SELECTORS]
    if (!destinationSelector) {
      throw new Error(`Destination chain ${transfer.to} not supported`)
    }

    const router = new ethers.Contract(routerAddress, CCIP_ROUTER_ABI, this.signer)

    // Encode receiver address
    const receiverBytes = ethers.AbiCoder.defaultAbiCoder().encode(
      ['address'],
      [transfer.receiver]
    )

    // Build CCIP message
    const message: CCIPMessage = {
      receiver: receiverBytes,
      data: transfer.data || '0x',
      tokenAmounts: [
        {
          token: transfer.token,
          amount: ethers.parseUnits(transfer.amount, 18),
        },
      ],
      feeToken: ethers.ZeroAddress, // Pay in native token
      extraArgs: '0x',
    }

    // Get fee estimate
    const fee = await router.getFee(destinationSelector, message)
    console.log('CCIP fee:', ethers.formatEther(fee), 'ETH')

    // Send message
    const tx = await router.ccipSend(destinationSelector, message, {
      value: fee,
    })

    const receipt = await tx.wait()
    return receipt.hash
  }

  /**
   * Estimate cross-chain transfer fee
   */
  async estimateFee(transfer: CrossChainTransfer): Promise<string> {
    const sourceChainId = transfer.from
    const routerAddress = CCIP_ROUTERS[sourceChainId as keyof typeof CCIP_ROUTERS]

    if (!routerAddress) {
      throw new Error(`CCIP not supported on chain ${sourceChainId}`)
    }

    const destinationSelector = CHAIN_SELECTORS[transfer.to as keyof typeof CHAIN_SELECTORS]
    if (!destinationSelector) {
      throw new Error(`Destination chain ${transfer.to} not supported`)
    }

    const router = new ethers.Contract(routerAddress, CCIP_ROUTER_ABI, this.provider)

    const receiverBytes = ethers.AbiCoder.defaultAbiCoder().encode(
      ['address'],
      [transfer.receiver]
    )

    const message: CCIPMessage = {
      receiver: receiverBytes,
      data: transfer.data || '0x',
      tokenAmounts: [
        {
          token: transfer.token,
          amount: ethers.parseUnits(transfer.amount, 18),
        },
      ],
      feeToken: ethers.ZeroAddress,
      extraArgs: '0x',
    }

    const fee = await router.getFee(destinationSelector, message)
    return ethers.formatEther(fee)
  }

  /**
   * Bridge tokens across chains
   */
  async bridgeTokens(
    sourceChain: number,
    destChain: number,
    tokenAddress: string,
    amount: string,
    recipient: string
  ): Promise<{
    txHash: string
    messageId: string
  }> {
    const transfer: CrossChainTransfer = {
      from: sourceChain,
      to: destChain,
      token: tokenAddress,
      amount,
      receiver: recipient,
    }

    const txHash = await this.sendCrossChain(transfer)

    // In production, you would extract the messageId from the transaction receipt events
    const messageId = ethers.id(txHash) // Placeholder

    return {
      txHash,
      messageId,
    }
  }
}

/**
 * Get CCIP service instance
 */
export function getCCIPService(
  signer: ethers.Signer,
  provider: ethers.Provider
): CCIPService {
  return new CCIPService(signer, provider)
}
