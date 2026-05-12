
export interface DataStructure {
  finance: {
    netAsset: number;
    totalAsset: number;
    targetAsset: number;
    accounts: {
      id: number;
      name: string;
      balance: number;
      category: 'cash' | 'investment';
      type: string;
      color?: string;
      target?: number;
      icon?: string;
    }[];
    transactions: {
      id: number;
      title: string;
      date: string;
      amount: number;
      type: 'income' | 'expense';
      icon: string;
    }[];
  };
  todos: {
    id: string;
    text: string;
    completed: boolean;
  }[];
  habits: {
    completed: Record<string, boolean>;
  };
  goals: {
    quarter: string;
    mainGoal: string;
    progress: number;
    keyResults: {
      id: number;
      name: string;
      status: 'completed' | 'in_progress';
      color: string;
    }[];
  };
  events: {
    day: number;
    title: string;
    color: string;
    time: string;
  }[];
}

class DataService {
  private static instance: DataService;
  private data: DataStructure | null = null;
  private subscribers: ((data: DataStructure) => void)[] = [];

  private constructor() {}

  public static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  public async fetchData(): Promise<DataStructure> {
    if (this.data) return this.data;
    
    try {
      const res = await fetch('/api/db');
      if (!res.ok) throw new Error('Failed to fetch data');
      this.data = await res.json();
      return this.data as DataStructure;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  public async updateData(newData: Partial<DataStructure>): Promise<DataStructure> {
    try {
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData),
      });
      
      if (!res.ok) throw new Error('Failed to update data');
      
      const updatedResponse = await res.json();
      if (updatedResponse.success) {
        this.data = updatedResponse.data;
        this.notifySubscribers();
        return this.data as DataStructure;
      } else {
        throw new Error('Update reported failure');
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  // Simple subscription for reactivity if needed, though hooks are better
  public subscribe(callback: (data: DataStructure) => void) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  private notifySubscribers() {
    if (this.data) {
      this.subscribers.forEach(cb => cb(this.data!));
    }
  }
}

export const dataService = DataService.getInstance();
