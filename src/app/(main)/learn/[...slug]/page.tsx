import { getTopicBySlug } from '@/lib/curriculum';
import { notFound } from 'next/navigation';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { PdfViewer } from '@/components/learn/pdf-viewer';
import { DiagnosticTest } from '@/components/learn/diagnostic-test';
import { AiExplanation } from '@/components/learn/ai-explanation';
import { ChatBot } from '@/components/learn/chat-bot';
import { Card, CardContent } from '@/components/ui/card';
import { Book, Bot, MessageSquare, TestTubeDiagonal } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import React from 'react';
import { translations } from '@/lib/locales';
import { LearnViewTabs } from '@/components/learn/learn-view-tabs';


export default function LearnPage({ params }: { params: { slug: string[] } }) {
  const { slug } = React.use(params);
  const topicData = getTopicBySlug(slug);

  if (!topicData) {
    notFound();
  }

  const { classLevel, subject, chapter, topic } = topicData;
  const mockPdfContent = `Content from PDF for topic: ${topic.name}. This is used to simulate content extraction for AI processing.`;
  
  // Since this is a server component now, we can't use hooks directly.
  // We'll determine the language from user settings if available, or default to English.
  // For the prototype, we'll assume a mechanism to get the user's language preference.
  // Let's default to English for now and pass names down.
  const isBangla = false; // This would be derived from user session in a real app.
  const topicName = isBangla ? topic.name_bn : topic.name;
  
  const breadcrumb = {
    class: isBangla ? classLevel.name_bn : classLevel.name,
    subject: isBangla ? subject.name_bn : subject.name,
    chapter: isBangla ? chapter.name_bn : chapter.name,
  }

  return (
    <div className="container mx-auto space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/subjects">{breadcrumb.class}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/subjects">{breadcrumb.subject}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/subjects">{breadcrumb.chapter}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{topicName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-4xl font-bold font-headline">{topicName}</h1>
      
      <LearnViewTabs
        topic={topic}
        mockPdfContent={mockPdfContent}
      />
    </div>
  );
}
