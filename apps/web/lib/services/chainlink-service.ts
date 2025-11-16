import { ethers } from 'ethers'

// Chainlink Price Feed ABI (simplified)
const PRICE_FEED_ABI = [
  'function latestRoundData() external view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound)',
  'function decimals() external view returns (uint8)',
  'function description() external view returns (string)',
]

// Known Chainlink Price Feed addresses
export const PRICE_FEEDS = {
  // Ethereum Mainnet
  1: {
    'ETH/USD': '0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419',
    'BTC/USD': '0xF4030086522a5bEEa4988F8cA5B36dbC97BeE88c',
    'LINK/USD': '0x2c1d072e956AFFC0D435Cb7AC38EF18d24d9127c',
    'USDC/USD': '0x8fFfFfd4AfB6115b954Bd326cbe7B4BA576818f6',
  },
  // Polygon
  137: {
    'MATIC/USD': '0xAB594600376Ec9fD91F8e885dADF0CE036862dE0',
    'ETH/USD': '0xF9680D99D6C9589e2a93a78A04A279e509205945',
    'BTC/USD': '0xc907E116054Ad103354f2D350FD2514433D57F6f',
    'USDC/USD': '0xfE4A8cc5b5B2366C1B58Bea3858e81843581b2F7',
  },
  // Sepolia Testnet
  11155111: {
    'ETH/USD': '0x694AA1769357215DE4FAC081bf1f309aDC325306',
    'BTC/USD': '0x1b44F3514812d835EB1BDB0acB33d3fA3351Ee43',
    'LINK/USD': '0xc59E3633BAAC79493d908e63626716e204A45EdF',
  },
  // Base
  8453: {
    'ETH/USD': '0x71041dddad3595F9CEd3DcCFBe3D1F4b0a16Bb70',
    'BTC/USD': '0x64c911996D3c6aC71f9b455B1E8E7266BcbD848F',
  },
}

export interface PriceData {
  price: string
  decimals: number
  updatedAt: Date
  source: string
}

export class ChainlinkService {
  private provider: ethers.Provider

  constructor(provider: ethers.Provider) {
    this.provider = provider
  }

  /**
   * Get price from Chainlink oracle
   */
  async getPrice(
    chainId: number,
    pair: string
  ): Promise<PriceData | null> {
    try {
      const feeds = PRICE_FEEDS[chainId as keyof typeof PRICE_FEEDS]
      if (!feeds) {
        console.warn(`No price feeds configured for chain ${chainId}`)
        return null
      }

      const feedAddress = feeds[pair as keyof typeof feeds]
      if (!feedAddress) {
        console.warn(`No feed address for ${pair} on chain ${chainId}`)
        return null
      }

      const priceFeed = new ethers.Contract(
        feedAddress,
        PRICE_FEED_ABI,
        this.provider
      )

      const [roundId, answer, startedAt, updatedAt, answeredInRound] =
        await priceFeed.latestRoundData()

      const decimals = await priceFeed.decimals()
      const description = await priceFeed.description()

      // Convert answer to human-readable price
      const price = ethers.formatUnits(answer, decimals)

      return {
        price,
        decimals: Number(decimals),
        updatedAt: new Date(Number(updatedAt) * 1000),
        source: description,
      }
    } catch (error) {
      console.error(`Error fetching price for ${pair}:`, error)
      return null
    }
  }

  /**
   * Get multiple prices at once
   */
  async getPrices(
    chainId: number,
    pairs: string[]
  ): Promise<Record<string, PriceData | null>> {
    const prices = await Promise.all(
      pairs.map(async (pair) => {
        const price = await this.getPrice(chainId, pair)
        return [pair, price] as const
      })
    )

    return Object.fromEntries(prices)
  }

  /**
   * Get all available prices for a chain
   */
  async getAllPrices(chainId: number): Promise<Record<string, PriceData | null>> {
    const feeds = PRICE_FEEDS[chainId as keyof typeof PRICE_FEEDS]
    if (!feeds) {
      return {}
    }

    const pairs = Object.keys(feeds)
    return this.getPrices(chainId, pairs)
  }

  /**
   * Calculate token value in USD
   */
  async calculateTokenValue(
    chainId: number,
    tokenAmount: string,
    pricePair: string
  ): Promise<string | null> {
    const priceData = await this.getPrice(chainId, pricePair)
    if (!priceData) {
      return null
    }

    const amount = parseFloat(tokenAmount)
    const price = parseFloat(priceData.price)
    const value = amount * price

    return value.toFixed(2)
  }
}

/**
 * Get Chainlink service instance
 */
export function getChainlinkService(provider: ethers.Provider): ChainlinkService {
  return new ChainlinkService(provider)
}
