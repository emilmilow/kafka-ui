import React from 'react';
import { TopicMessageHeader } from 'generated-sources';

export interface MessageToReproduce {
  key?: string;
  content?: string;
  headers?: TopicMessageHeader[];
  partition?: number;
}

export interface ProduceMessageContextProps {
  produceMessage: (message: MessageToReproduce) => void;
}

const ProduceMessageContext = React.createContext<ProduceMessageContextProps>(
  {} as ProduceMessageContextProps
);

export default ProduceMessageContext;

