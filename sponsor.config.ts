import { defineConfig, tierPresets, type Sponsorship } from 'sponsorkit'

const escapeXmlAmp = (url?: string) =>
  url?.replace(
    /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-fA-F]+;)/g,
    '&amp;',
  )

const escapeXmlUrls = (sponsors: Sponsorship[]) =>
  sponsors.map((item) => ({
    ...item,
    sponsor: {
      ...item.sponsor,
      linkUrl: escapeXmlAmp(item.sponsor.linkUrl),
      websiteUrl: escapeXmlAmp(item.sponsor.websiteUrl),
    },
  }))

const tiers = [
  {
    title: 'Past Sponsors',
    monthlyDollars: -1,
    preset: tierPresets.xs,
  },
  {
    title: 'Supporters',
    preset: {
      avatar: { size: 42 },
      boxWidth: 86,
      boxHeight: 82,
      container: { sidePadding: 20 },
      name: { maxLength: 16 },
    },
  },
  {
    title: 'Backers',
    monthlyDollars: 20,
    preset: tierPresets.medium,
  },
  {
    title: 'Bronze Sponsors',
    monthlyDollars: 100,
    preset: tierPresets.large,
  },
  {
    title: 'Gold Production Partners',
    monthlyDollars: 300,
    preset: tierPresets.xl,
  },
]

export default defineConfig({
  github: {
    login: 'zoedsoupe',
    type: 'user',
  },
  outputDir: './sponsorkit',
  formats: ['svg', 'png', 'json'],
  imageFormat: 'png',
  includePastSponsors: true,
  onSponsorsReady: (sponsors) => {
    for (const item of sponsors) {
      if (item.sponsor.login === 'coderabbitai') {
        const url =
          'https://www.coderabbit.ai/?utm_source=oss&utm_medium=github&utm_campaign=zoedsoupe'
        item.sponsor.websiteUrl = url
        item.sponsor.linkUrl = url
      } else if (item.sponsor.login === 'atuinsh') {
        item.sponsor.websiteUrl = 'https://atuin.sh'
        item.sponsor.linkUrl = 'https://atuin.sh'
      }
    }
    return sponsors
  },
  tiers,
  renders: [
    {
      name: 'sponsors',
      width: 800,
      formats: ['svg', 'png'],
      onBeforeRenderer: escapeXmlUrls,
    },
    {
      name: 'sponsors.data',
      formats: ['json'],
    },
    {
      name: 'sponsors.wide',
      width: 1000,
      formats: ['svg'],
      onBeforeRenderer: escapeXmlUrls,
    },
    {
      name: 'sponsors.community',
      width: 800,
      formats: ['svg'],
      filter: (sponsor) => sponsor.monthlyDollars < 100,
      onBeforeRenderer: escapeXmlUrls,
    },
    {
      name: 'sponsors.hero',
      width: 800,
      formats: ['svg'],
      filter: (sponsor) => sponsor.monthlyDollars >= 300,
      onBeforeRenderer: escapeXmlUrls,
    },
  ],
})
