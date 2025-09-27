export interface Transaction {
  id: number
  time: string
  user: string
  product: string
  amount: number
}

export interface KPIData {
  todayRevenue: number
  onlineUsers: number
  systemHealth: number
}

export class MockDataService {
  private static instance: MockDataService

  public static getInstance(): MockDataService {
    if (!MockDataService.instance) {
      MockDataService.instance = new MockDataService()
    }
    return MockDataService.instance
  }

  generateRandomTransaction(): Transaction {
    const products = ['iPhone 15', 'MacBook Pro', 'AirPods Pro', 'iPad Air', 'Apple Watch', 'iMac', 'Mac Mini']
    const now = new Date()
    
    return {
      id: Date.now() + Math.random(),
      time: now.toLocaleTimeString(),
      user: `U***${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      product: products[Math.floor(Math.random() * products.length)],
      amount: Math.floor(Math.random() * 25000) + 1000
    }
  }

  getKPIData(): KPIData {
    return {
      todayRevenue: Math.floor(Math.random() * 100000) + 1000000,
      onlineUsers: Math.floor(Math.random() * 20000) + 80000,
      systemHealth: Math.floor(Math.random() * 5) + 95 + Math.random()
    }
  }

  getSalesData() {
    return Array.from({length: 7}, () => Math.floor(Math.random() * 50) + 50)
  }

  getOrderData() {
    return Array.from({length: 7}, () => Math.floor(Math.random() * 500) + 600)
  }
}
