'use client';
import {
  Card,
  CardContent
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTranslation } from '@/hooks/use-translation';
import type { Topic } from '@/lib/curriculum';
import { Book, Bot, MessageSquare, TestTubeDiagonal } from 'lucide-react';
import React, { useState } from 'react';
import { AiExplanation } from './ai-explanation';
import { ChatBot } from './chat-bot';
import { DiagnosticTest } from './diagnostic-test';
import { PdfViewer } from './pdf-viewer';

type View = 'materials' | 'test' | 'ai-explanation' | 'chat';

interface LearnViewTabsProps {
  topic: Topic;
  mockPdfContent: string;
}

export function LearnViewTabs({ topic, mockPdfContent }: LearnViewTabsProps) {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const [activeView, setActiveView] = useState<View>('materials');

  const views = [
    { id: 'materials', label: t('learn.study_materials'), icon: Book },
    { id: 'test', label: t('learn.diagnostic_test'), icon: TestTubeDiagonal },
    { id: 'ai-explanation', label: t('learn.ai_explanation'), icon: Bot },
    { id: 'chat', label: t('learn.chat.title'), icon: MessageSquare },
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'materials':
        return (
          <Card>
            <CardContent className="p-0">
              <PdfViewer pdfUrl={topic.pdfUrl} />
            </CardContent>
          </Card>
        );
      case 'test':
        return (
          <Card>
            <CardContent className="p-4 md:p-6 flex justify-center">
              <div className="w-full max-w-2xl">
                <DiagnosticTest pdfContent={mockPdfContent} />
              </div>
            </CardContent>
          </Card>
        );
      case 'ai-explanation':
        return (
          <Card>
            <CardContent className="p-4 md:p-6">
              <AiExplanation topicContent={mockPdfContent} />
            </CardContent>
          </Card>
        );
      case 'chat':
        return (
          <Card>
            <CardContent className="p-4 md:p-6">
              <ChatBot pdfContent={mockPdfContent} />
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };
  
  return (
    <>
      {isMobile ? (
        <Select
          value={activeView}
          onValueChange={value => setActiveView(value as View)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a section" />
          </SelectTrigger>
          <SelectContent>
            {views.map(view => (
              <SelectItem key={view.id} value={view.id}>
                <div className="flex items-center gap-2">
                  <view.icon className="h-4 w-4" />
                  {view.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Tabs
          value={activeView}
          onValueChange={value => setActiveView(value as View)}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
            {views.map(view => (
              <TabsTrigger key={view.id} value={view.id}>
                <view.icon className="mr-2 h-4 w-4" />
                {view.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      <div className="mt-4">{renderContent()}</div>
    </>
  );
}
