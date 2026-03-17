export interface RecognizedSign {
  id: string;
  name: string;
  iconName: string;
  timestamp: number;
}

export interface SystemNotification {
  id: string;
  message: string;
  type: 'error' | 'info' | 'warning';
  timestamp: number;
}
