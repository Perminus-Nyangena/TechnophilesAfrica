import * as React from 'npm:react@18.3.1'
import { Html, Head, Body, Container, Heading, Text, Img } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string; email?: string; organisation?: string; phone?: string; interests?: string;
  summary?: string; recommendations?: { vertical: string; fit: string; reason: string }[]; nextSteps?: string[];
}
const Email = ({ name, email, organisation, phone, interests, summary, recommendations = [], nextSteps = [] }: Props) => (
  <Html><Head /><Body style={{ backgroundColor: '#ffffff', fontFamily: 'Inter, Arial, sans-serif', color: 'hsl(160, 28%, 12%)' }}>
    <Container style={{ padding: '24px', maxWidth: '600px' }}>
      <Img src="https://www.technophilesafrica.com/__l5e/assets-v1/336eebc9-c287-4bb8-96e6-63770a541a17/technophiles_official_logo.png" width="280" alt="Technophiles Conglomerate Africa" />
      <Heading>AI Advisor investor enquiry</Heading>
      <Text>Name: {name || 'Not provided'}<br />Email: {email}<br />Organisation: {organisation || 'Not provided'}<br />Phone: {phone || 'Not provided'}</Text>
      <Heading as="h2">Investment interests</Heading><Text>{interests}</Text>
      <Heading as="h2">AI recommendations</Heading><Text>{summary}</Text>
      {recommendations.map((r, i) => <Text key={i}><strong>{r.vertical} ({r.fit} fit)</strong><br />{r.reason}</Text>)}
      <Heading as="h2">Next steps</Heading>{nextSteps.map((s, i) => <Text key={i}>{i + 1}. {s}</Text>)}
    </Container>
  </Body></Html>
)
export const template = {
  component: Email, subject: 'New AI Advisor investor enquiry', displayName: 'Investor enquiry',
  to: 'contact@technophilesafrica.com',
  previewData: { name: 'Sample Investor', email: 'investor@example.com', interests: 'Climate investment in East Africa', summary: 'Example recommendation', recommendations: [], nextSteps: [] },
} satisfies TemplateEntry