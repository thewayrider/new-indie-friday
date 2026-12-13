import { orderRankField } from '@sanity/orderable-document-list'

export default {
  name: 'release',
  title: 'Release',
  type: 'document',
  fields: [
    {
      name: 'songTitle',
      title: 'Song Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'artistName',
      title: 'Artist Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
	
	{
      name: 'genre',
      title: 'Genre',
      type: 'string',
      description: 'As designated by Spotify.',
    },
	
    {
      name: 'releaseType',
      title: 'Release Type',
      type: 'string',
      options: {
        list: [
          { title: 'Single', value: 'single' },
          { title: 'EP', value: 'ep' },
          { title: 'Album', value: 'album' },
        ],
        layout: 'radio',
      },
      description: 'Is this track a standalone single, or from an EP or album?',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'albumOrEpName',
      title: 'Album / EP Name',
      type: 'string',
      description: 'The name of the EP or album this track is from. Not needed for singles.',
      hidden: ({ parent }) => !parent || parent.releaseType === 'single',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const type = context.parent && context.parent.releaseType;
          if ((type === 'ep' || type === 'album') && !value) {
            return 'Enter the name of the EP or album.';
          }
          return true;
        }),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc, options) => {
          const { artistName, songTitle } = options.parent || doc;
          return `${artistName || ''} ${songTitle || ''}`;
        },
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'blurb',
      title: 'Blurb',
      type: 'array',
      of: [
        {
          type: 'block',
          marks: {
            annotations: [
              {
                name: 'externalLink',
                title: 'External link',
                type: 'object',
                fields: [
                  {
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (Rule) =>
                      Rule.uri({ scheme: ['http', 'https'] }),
                  },
                ],
              },
              {
                name: 'internalLink',
                title: 'Internal reference',
                type: 'object',
                fields: [
                  {
                    name: 'reference',
                    title: 'Linked document',
                    type: 'reference',
                    to: [{ type: 'release' }, { type: 'spotlightArtist' }],
                  },
                ],
              },
            ],
          },
        },
      ],
      description: 'The write-up shown on this release\'s individual page. Highlight text and use the link tool to add external links (e.g. Spotify) or internal references to other releases/artists.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'albumArt',
      title: 'Album Art',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'musicPlatform',
      title: 'Music Platform',
      type: 'string',
      options: {
        list: [
          { title: 'Spotify', value: 'spotify' },
          { title: 'SoundCloud', value: 'soundcloud' },
          { title: 'Bandcamp', value: 'bandcamp' },
          { title: 'Apple Music', value: 'appleMusic' },
          { title: 'YouTube', value: 'youtube' },
        ],
      },
      initialValue: 'spotify',
      description: 'Select the primary streaming/music platform for this release.',
    },
    {
      name: 'spotifyUrl',
      title: 'Music Platform URL',
      type: 'url',
      description: 'Link to the track, album, or artist page on the selected music platform (Spotify, SoundCloud, etc.)',
      validation: (Rule) =>
        Rule.required().uri({
          scheme: ['http', 'https'],
        }),
    },
    {
      name: 'releaseDate',
      title: 'Release Date',
      type: 'date',
      description: 'Used to order releases on the homepage (most recent first)',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'discoverySource',
      title: 'Discovery Source / Tastemaker',
      type: 'string',
      options: {
        list: [
          { title: 'Acid Stag', value: 'Acid Stag' },
          { title: 'AIR Charts', value: 'AIR Charts' },
          { title: 'allmusic.com (https://www.allmusic.com)', value: 'allmusic.com' },
          { title: 'AMRAP Indie', value: 'AMRAP Indie' },
          { title: 'Bandcamp Indie', value: 'Bandcamp Indie' },
          { title: 'chosic.com (https://www.chosic.com)', value: 'chosic.com' },
          { title: 'Futuremag Music', value: 'Futuremag Music' },
          { title: 'Happy Mag', value: 'Happy Mag' },
          { title: 'ListenBrainz / MusicBrainz', value: 'MusicBrainz' },
          { title: 'Rolling Stone AU', value: 'Rolling Stone AU' },
          { title: 'Roots Online NZ', value: 'Roots Online NZ' },
          { title: 'Spotify New Music Friday', value: 'Spotify' },
          { title: 'The Note', value: 'The Note' },
          { title: 'Triple J', value: 'Triple J' },
          { title: 'Triple J Unearthed', value: 'Triple J Unearthed' },
          { title: 'YouTube', value: 'YouTube' },
          { title: 'Artist / Direct Submission', value: 'Direct Submission' },
          { title: 'Other / Manual Search', value: 'Other' },
        ],
      },
      description: 'Which website, chart, or publication discovered this track? Quick links: https://www.chosic.com | https://www.allmusic.com',
    },
    {
      name: 'discoveryUrl',
      title: 'Discovery Source URL',
      type: 'url',
      description: 'Direct link to the article, review, or chart page. If left blank, it will automatically link to the source homepage.',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['http', 'https'],
          allowRelative: false,
        }),
    },
    {
      name: 'socialLinks',
      title: 'Social Media & Websites',
      type: 'array',
      of: [{ type: 'socialLink' }],
      description: 'Add links to the artist\'s social media or website.',
    },
	
    orderRankField({ type: 'release', newItemPosition: 'before' }),
  ],
  preview: {
    select: {
      title: 'songTitle',
      artistName: 'artistName',
      releaseDate: 'releaseDate',
      media: 'albumArt',
    },
    prepare(selection) {
      const { title, artistName, releaseDate, media } = selection;
      return {
        title: title,
        subtitle: `${artistName} ${releaseDate ? `(${releaseDate})` : ''}`,
        media: media,
      };
    },
  },
}