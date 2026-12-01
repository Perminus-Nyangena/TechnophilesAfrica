import * as React from 'npm:react@18.3.1'
import { Html, Head, Body, Container, Heading, Text, Img, Preview } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { name?: string; category?: string; description?: string; amount?: string; reference?: string }

const Email = ({ name, category, description, amount, reference }: Props) => (
  <Html lang="en"><Head /><Preview>Thank you, your payment was received</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#0b1a2e' }}>
      <Container style={{ padding: '24px', maxWidth: '600px' }}>
        <Img src="https://www.technophilesafrica.com/__l5e/assets-v1/336eebc9-c287-4bb8-96e6-63770a541a17/technophiles_official_logo.png" width="260" alt="Technophiles Conglomerate Africa" />
        <Heading style={{ color: '#0b1a2e' }}>Thank you{name ? `, ${name}` : ''}</Heading>
        <Text>We have received your payment. Please keep this email as your receipt.</Text>
        <Text style={{ backgroundColor: '#fff6e5', padding: '16px', borderRadius: '10px' }}>
          Amount: KES {amount}<br />For: {description}<br />Category: {category}<br />Reference: {reference}
        </Text>
        <Text>If anything looks wrong, simply reply to contact@technophilesafrica.com and we will help.</Text>
        <Text style={{ color: '#5b6b80' }}>Technophiles Conglomerate · Nairobi, Kenya</Text>
      </Container>
    </Body></Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `Your payment receipt ${d.reference ?? ''}`.trim(),
  displayName: 'Payment receipt',
  previewData: { name: 'Jane', category: 'Services', description: 'Invoice 104', amount: '5,000', reference: 'TCA-SAMPLE-1234' },
} satisfies TemplateEntry
