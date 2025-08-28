import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateHairstylePreview(photoUrl, hairstyleDescription) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Generate a detailed description of how this person would look with the following hairstyle: ${hairstyleDescription}. Focus on realistic details about hair texture, length, color, and how it frames their face. Be specific about the transformation.`
            },
            {
              type: 'image_url',
              image_url: {
                url: photoUrl
              }
            }
          ]
        }
      ],
      max_tokens: 500
    });

    return {
      success: true,
      description: response.choices[0].message.content,
      generatedImageUrl: photoUrl // For demo purposes, using the original image
    };
  } catch (error) {
    console.error('Error generating hairstyle preview:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

export async function analyzeUserPhoto(photoUrl) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this person\'s face shape and current hairstyle. Determine their face shape (oval, round, square, heart, or diamond) and describe their current hair. This will help recommend suitable hairstyles.'
            },
            {
              type: 'image_url',
              image_url: {
                url: photoUrl
              }
            }
          ]
        }
      ],
      max_tokens: 300
    });

    return {
      success: true,
      analysis: response.choices[0].message.content
    };
  } catch (error) {
    console.error('Error analyzing photo:', error);
    return {
      success: false,
      error: error.message
    };
  }
}