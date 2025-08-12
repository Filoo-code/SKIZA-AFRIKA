import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { query, maxResults = 10 } = await req.json()
    
    if (!query) {
      return new Response(
        JSON.stringify({ error: 'Query parameter is required' }), 
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const YOUTUBE_API_KEY = Deno.env.get('YOUTUBE_DATA_API_KEY')
    
    if (!YOUTUBE_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'YouTube API key not configured' }), 
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Search for videos
    const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search')
    searchUrl.searchParams.set('part', 'snippet')
    searchUrl.searchParams.set('q', query)
    searchUrl.searchParams.set('type', 'video')
    searchUrl.searchParams.set('videoCategoryId', '10') // Music category
    searchUrl.searchParams.set('maxResults', maxResults.toString())
    searchUrl.searchParams.set('key', YOUTUBE_API_KEY)

    console.log('Searching YouTube for:', query)
    
    const searchResponse = await fetch(searchUrl.toString())
    
    if (!searchResponse.ok) {
      const errorText = await searchResponse.text()
      console.error('YouTube API error:', errorText)
      return new Response(
        JSON.stringify({ error: 'YouTube API request failed' }), 
        { 
          status: searchResponse.status, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const searchData = await searchResponse.json()
    
    if (!searchData.items || searchData.items.length === 0) {
      return new Response(
        JSON.stringify({ songs: [] }), 
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Get video details for duration
    const videoIds = searchData.items.map((item: any) => item.id.videoId).join(',')
    const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos')
    detailsUrl.searchParams.set('part', 'contentDetails,statistics')
    detailsUrl.searchParams.set('id', videoIds)
    detailsUrl.searchParams.set('key', YOUTUBE_API_KEY)

    const detailsResponse = await fetch(detailsUrl.toString())
    const detailsData = await detailsResponse.json()

    // Parse duration from ISO 8601 format (PT4M13S) to seconds
    const parseDuration = (duration: string): number => {
      const match = duration.match(/PT(?:(\d+)M)?(?:(\d+)S)?/)
      if (!match) return 0
      const minutes = parseInt(match[1] || '0')
      const seconds = parseInt(match[2] || '0')
      return minutes * 60 + seconds
    }

    // Extract artist and title from video title
    const parseTitle = (title: string) => {
      // Common patterns: "Artist - Title", "Artist: Title", "Title by Artist"
      let artist = 'Unknown Artist'
      let songTitle = title

      if (title.includes(' - ')) {
        const parts = title.split(' - ')
        artist = parts[0].trim()
        songTitle = parts.slice(1).join(' - ').trim()
      } else if (title.includes(': ')) {
        const parts = title.split(': ')
        artist = parts[0].trim()
        songTitle = parts.slice(1).join(': ').trim()
      } else if (title.toLowerCase().includes(' by ')) {
        const parts = title.toLowerCase().split(' by ')
        songTitle = parts[0].trim()
        artist = parts[1].trim()
      }

      // Clean up common prefixes/suffixes
      songTitle = songTitle
        .replace(/\(official.*?\)/gi, '')
        .replace(/\[official.*?\]/gi, '')
        .replace(/\(music video\)/gi, '')
        .replace(/\[music video\]/gi, '')
        .replace(/\(lyric.*?\)/gi, '')
        .replace(/\[lyric.*?\]/gi, '')
        .trim()

      return { artist, title: songTitle }
    }

    const songs = searchData.items.map((item: any, index: number) => {
      const { artist, title } = parseTitle(item.snippet.title)
      const details = detailsData.items?.[index]
      const duration = details ? parseDuration(details.contentDetails.duration) : 0

      return {
        id: item.id.videoId,
        title: title,
        artist: artist,
        genre: 'YouTube',
        youtube_id: item.id.videoId,
        cover_url: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        duration: duration,
        description: item.snippet.description,
        published_at: item.snippet.publishedAt,
        channel_title: item.snippet.channelTitle,
        view_count: details?.statistics?.viewCount || 0
      }
    })

    console.log(`Found ${songs.length} songs for query: ${query}`)

    return new Response(
      JSON.stringify({ songs }), 
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Error in youtube-search function:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }), 
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})