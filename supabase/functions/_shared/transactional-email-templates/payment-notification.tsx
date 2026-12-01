import * as React from 'npm:react@18.3.1'
import { Html, Head, Body, Container, Heading, Text, Preview } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { name?: string; email?: string; phone?: string; category?: string; description?: string; amount?: string; reference?: string; channel?: string }

const Email = ({ name, email, phone, category, description, amount, reference, channel }: Props) => (
  <Html lang="en"><Head /><Preview>New payment received on the website</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#0b1a2e' }}>
      <Container style={{ padding: '24px', maxWidth: '600px' }}>
        <Heading>New payment received</Heading>
        <Text>
          Amount: KES {amount}<br />Name: {name}<br />Email: {email}<br />Phone: {phone || 'Not provided'}<br />
          Category: {category}<br />For: {description}<br />Paid by: {channel || 'Not reported'}<br />Reference: {reference}
        </Text>
      </Container>
    </Body></Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `Payment received: KES ${d.amount ?? ''}`,
  displayName: 'Payment notification',
  to: 'perminus@technophilesafrica.com',
  previewData: { name: 'Jane', email: 'jane@example.com', category: 'Services', description: 'Invoice 104', amount: '5,000', reference: 'TCA-SAMPLE-1234', channel: 'mobile_money' },
} satisfies TemplateEntry
