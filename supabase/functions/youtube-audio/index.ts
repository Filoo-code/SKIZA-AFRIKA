import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { videoId, action } = await req.json()
    
    if (!videoId) {
      return new Response(
        JSON.stringify({ error: 'Video ID is required' }), 
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    console.log(`Processing YouTube video: ${videoId}, action: ${action}`)

    // Get video metadata
    const oEmbedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    const metaResponse = await fetch(oEmbedUrl)
    
    if (!metaResponse.ok) {
      console.error('Failed to get video metadata')
      return new Response(
        JSON.stringify({ error: 'Video not found or unavailable' }), 
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const metaData = await metaResponse.json()
    console.log('Video metadata:', metaData.title)

    // Return YouTube embed URL for hidden player
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&showinfo=0&rel=0&modestbranding=1`

    if (action === 'stream') {
      return new Response(
        JSON.stringify({ 
          audioUrl: embedUrl,
          title: metaData.title,
          duration: null,
          thumbnail: metaData.thumbnail_url,
          isYouTubeEmbed: true
        }), 
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    } else if (action === 'download') {
      // For download, return the regular YouTube URL
      return new Response(
        JSON.stringify({ 
          downloadUrl: `https://www.youtube.com/watch?v=${videoId}`,
          filename: `${metaData.title}.mp4`,
          title: metaData.title,
          size: null
        }), 
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Invalid action' }), 
      { 
        status: 400, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Error in youtube-audio function:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }), 
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})