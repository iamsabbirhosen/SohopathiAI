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
import { LearnViewTabs } from '@/components/learn/learn-view-tabs';
import React from 'react';
import { extractTextFromPdf } from '@/lib/pdf-parser';

export default async function LearnPage({ params }: { params: { slug: string[] } }) {
  const { slug } = params;
  const topicData = getTopicBySlug(slug);

  if (!topicData) {
    notFound();
  }

  const { classLevel, subject, chapter, topic } = topicData;

  let pdfContent = `This is mock content for the topic: ${topic.name}. The actual PDF could not be processed.`;
  try {
    pdfContent = await extractTextFromPdf(topic.pdfUrl);
  } catch (error) {
    console.error(`Failed to extract text from PDF for topic ${topic.name}:`, error);
    // The default mock content will be used.
  }
  
  // This is a server component, so we can't use the useTranslation hook directly.
  // We'll assume a mechanism to get the user's language preference.
  // For the prototype, we'll default to English.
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
        pdfContent={pdfContent}
      />
    </div>
  );
}
