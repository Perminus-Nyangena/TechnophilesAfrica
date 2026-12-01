import * as React from 'npm:react@18.3.1'
import { Html, Head, Body, Container, Heading, Text, Img } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { source?: string; fields?: { label: string; value: string }[] }

const Email = ({ source, fields = [] }: Props) => (
  <Html><Head /><Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: 'hsl(160, 28%, 12%)' }}>
    <Container style={{ padding: '24px', maxWidth: '600px' }}>
      <Img src="https://www.technophilesafrica.com/__l5e/assets-v1/336eebc9-c287-4bb8-96e6-63770a541a17/technophiles_official_logo.png" width="280" alt="Technophiles Conglomerate Africa" />
      <Heading>New enquiry: {source}</Heading>
      {fields.filter((f) => f.value).map((f, i) => <Text key={i}><strong>{f.label}:</strong> {f.value}</Text>)}
      <Text>This enquiry is also saved in your owner inbox on the site.</Text>
    </Container>
  </Body></Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `New enquiry: ${d.source ?? 'Website'}`,
  displayName: 'Site enquiry',
  to: 'contact@technophilesafrica.com',
  previewData: { source: 'AgroEvolution', fields: [{ label: 'Name', value: 'Sample Person' }, { label: 'Role', value: 'Investor' }] },
} satisfies TemplateEntry
