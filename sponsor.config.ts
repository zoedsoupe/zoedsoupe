import { defineConfig, tierPresets } from 'sponsorkit'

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
  replaceLinks: (sponsor) => {
    if (sponsor.sponsor.login === 'coderabbitai')
      return 'https://www.coderabbit.ai'
    if (sponsor.sponsor.login === 'atuinsh')
      return 'https://atuin.sh'
    return ''
  },
  onSponsorsReady: (sponsors) => {
    const escapeXmlAmp = (url?: string) =>
      url?.replace(
        /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-fA-F]+;)/g,
        '&amp;',
      )

    for (const item of sponsors) {
      if (item.sponsor.linkUrl?.includes('&'))
        item.sponsor.linkUrl = escapeXmlAmp(item.sponsor.linkUrl)
      if (item.sponsor.websiteUrl?.includes('&'))
        item.sponsor.websiteUrl = escapeXmlAmp(item.sponsor.websiteUrl)
    }
    return sponsors
  },
  tiers,
  renders: [
    {
      name: 'sponsors',
      width: 800,
      formats: ['svg', 'png', 'json'],
    },
    {
      name: 'sponsors.wide',
      width: 1000,
      formats: ['svg'],
    },
    {
      name: 'sponsors.community',
      width: 800,
      formats: ['svg'],
      filter: (sponsor) => sponsor.monthlyDollars < 100,
    },
    {
      name: 'sponsors.hero',
      width: 800,
      formats: ['svg'],
      filter: (sponsor) => sponsor.monthlyDollars >= 300,
    },
  ],
})
