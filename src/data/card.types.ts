export type CardDetails = {
  holder: string;
  number: string;
  month: string;
  year: string;
  cvc: string;
};

export type CardField = keyof CardDetails;

export type CardErrors = Partial<Record<CardField, string>>;
