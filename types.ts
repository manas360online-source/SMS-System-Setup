
export enum MessageType {
  OTP = 'OTP',
  SESSION_REMINDER = 'SESSION_REMINDER',
  CRISIS_ALERT = 'CRISIS_ALERT',
  PAYMENT_FAILURE = 'PAYMENT_FAILURE',
  DELIVERY_TRACKING = 'DELIVERY_TRACKING',
  MARKETING = 'MARKETING'
}

export enum DeliveryStatus {
  QUEUED = 'Queued',
  SENT = 'Sent',
  DELIVERED = 'Delivered',
  FAILED = 'Failed'
}

export interface SMSLog {
  id: string;
  recipient: string;
  type: MessageType;
  content: string;
  status: DeliveryStatus;
  timestamp: Date;
  provider: 'Twilio' | 'Exotel' | 'Heyo';
  cost: number;
}

export interface Template {
  id: string;
  type: MessageType;
  name: string;
  content: string;
  variables: string[];
}

export interface ProviderConfig {
  name: 'Twilio' | 'Exotel' | 'Heyo';
  accountSid: string;
  authToken: string;
  fromNumber: string;
  isActive: boolean;
}
