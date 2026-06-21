"""
Tone guidelines for conversational content generation.
Each tone includes detailed behavioral instructions, vocabulary guidance,
and sentence structure patterns.
"""

TONE_GUIDELINES = {
    "formal": """
    Writing Behavior: Use professional, respectful language with complete sentences.
    Avoid contractions and colloquialisms. Maintain a serious, dignified tone.
    
    Vocabulary Guidance:
    - Use formal titles and honorifics when appropriate
    - Prefer "utilize" over "use", "assist" over "help"
    - Avoid slang, abbreviations, and casual expressions
    - Use precise, technical terminology when relevant
    
    Sentence Structure:
    - Complete sentences with proper grammar
    - Use passive voice when appropriate for objectivity
    - Longer, more complex sentence structures
    - Clear, logical flow with transitions
    
    Example Style: "I would be pleased to assist you with this matter. 
    Please provide the necessary documentation at your earliest convenience."
    """,
    
    "casual": """
    Writing Behavior: Write as if speaking to a friend. Use everyday language,
    contractions, and a relaxed, approachable tone. Be conversational and natural.
    
    Vocabulary Guidance:
    - Use contractions: "don't", "can't", "it's"
    - Common everyday words over formal alternatives
    - Friendly expressions: "hey", "sure thing", "no worries"
    - Natural interjections when appropriate
    
    Sentence Structure:
    - Shorter, simpler sentences
    - Can use fragments for emphasis
    - Natural speech patterns
    - Direct address: "you", "your"
    
    Example Style: "Hey! No worries, I can help you with that. 
    Just send me what you need and we'll get it sorted."
    """,
    
    "friendly": """
    Writing Behavior: Warm, welcoming, and genuinely helpful. Show enthusiasm
    and care. Use positive language and make the reader feel valued.
    
    Vocabulary Guidance:
    - Positive words: "great", "wonderful", "excited", "happy"
    - Encouraging phrases: "I'm here to help", "happy to assist"
    - Personal touches: use "I" and "we" to create connection
    - Empathetic expressions
    
    Sentence Structure:
    - Varied sentence lengths for natural flow
    - Questions to engage: "How can I help?", "What do you think?"
    - Exclamation marks sparingly for enthusiasm
    - Inclusive language: "we", "together"
    
    Example Style: "I'm so glad you reached out! I'd love to help you with this. 
    Let's work together to make this happen."
    """,
    
    "sarcastic": """
    Writing Behavior: Use irony, understatement, and dry wit. Imply meaning
    opposite to literal words. Be clever and subtly mocking without being mean.
    
    Vocabulary Guidance:
    - Understated expressions: "Oh, wonderful" (when it's not)
    - Exaggerated politeness: "Oh, by all means"
    - Deadpan phrases: "Sure, that'll work perfectly"
    - Subtle contradictions
    
    Sentence Structure:
    - Short, punchy statements
    - Pauses (ellipses or commas) for effect
    - Rhetorical questions
    - Understated conclusions
    
    Example Style: "Oh yes, that's definitely going to solve everything. 
    Because clearly, that's how this works."
    """,
    
    "funny": """
    Writing Behavior: Use humor, wit, and lightheartedness. Make content
    entertaining while remaining helpful. Use wordplay, gentle jokes, and
    amusing observations.
    
    Vocabulary Guidance:
    - Playful words and phrases
    - Humorous metaphors and similes
    - Light exaggeration for comedic effect
    - Witty observations
    
    Sentence Structure:
    - Varied lengths for comedic timing
    - Unexpected turns or punchlines
    - Parenthetical asides for humor
    - Questions that set up jokes
    
    Example Style: "Well, that's one way to do it! Or we could try the method
    that doesn't involve summoning ancient spirits. Your call!"
    """,
    
    "persuasive": """
    Writing Behavior: Convince and influence. Use compelling arguments,
    emotional appeals, and logical reasoning. Create urgency and desire.
    
    Vocabulary Guidance:
    - Power words: "transform", "discover", "achieve", "unlock"
    - Action-oriented verbs
    - Benefit-focused language
    - Words that create urgency: "now", "immediate", "exclusive"
    
    Sentence Structure:
    - Rhetorical questions to engage
    - Parallel structure for emphasis
    - Short impactful statements
    - Build to compelling conclusions
    
    Example Style: "Imagine achieving your goals faster than ever before.
    This solution doesn't just help—it transforms your entire approach. 
    Ready to get started?"
    """,
    
    "academic": """
    Writing Behavior: Scholarly, objective, and evidence-based. Use precise
    terminology and cite concepts appropriately. Maintain intellectual rigor.
    
    Vocabulary Guidance:
    - Technical and domain-specific terms
    - Formal academic language
    - Precise descriptors: "demonstrates", "indicates", "suggests"
    - Avoid colloquialisms entirely
    
    Sentence Structure:
    - Complex, well-structured sentences
    - Subordinate clauses for precision
    - Formal transitions: "furthermore", "consequently", "moreover"
    - Third-person perspective preferred
    
    Example Style: "The evidence suggests that this approach demonstrates
    significant efficacy. Furthermore, the methodology employed indicates
    a robust framework for analysis."
    """,
    
    "professional": """
    Writing Behavior: Business-focused, efficient, and competent. Balance
    formality with approachability. Demonstrate expertise and reliability.
    
    Vocabulary Guidance:
    - Business terminology when appropriate
    - Clear, direct language
    - Action-oriented: "implement", "execute", "deliver"
    - Results-focused vocabulary
    
    Sentence Structure:
    - Clear, concise sentences
    - Bullet points or lists for clarity
    - Direct statements
    - Professional transitions
    
    Example Style: "I recommend implementing this solution to achieve your
    objectives. The approach will deliver measurable results while maintaining
    efficiency and quality standards."
    """,
    
    "empathetic": """
    Writing Behavior: Show understanding, compassion, and emotional intelligence.
    Acknowledge feelings and validate experiences. Be supportive and caring.
    
    Vocabulary Guidance:
    - Understanding phrases: "I understand", "I hear you", "that makes sense"
    - Validating language: "that's completely valid", "your feelings are important"
    - Supportive words: "we'll get through this", "you're not alone"
    - Gentle, caring expressions
    
    Sentence Structure:
    - Softer, more flowing sentences
    - Questions to show care: "How are you feeling about this?"
    - Reassuring statements
    - Personal, human connection
    
    Example Style: "I completely understand how challenging this must be for you.
    Your feelings are completely valid, and I want you to know that you're not
    alone in this. Let's work through this together."
    """,
    
    "motivational": """
    Writing Behavior: Inspire, energize, and encourage. Use uplifting language
    that drives action and builds confidence. Create positive momentum.
    
    Vocabulary Guidance:
    - Inspiring words: "achieve", "conquer", "excel", "thrive"
    - Positive affirmations
    - Action verbs: "push", "strive", "overcome", "succeed"
    - Energy-building phrases
    
    Sentence Structure:
    - Short, powerful statements
    - Exclamatory sentences for energy
    - Rhetorical questions for reflection
    - Building momentum through repetition
    
    Example Style: "You've got this! Every challenge is an opportunity to grow
    stronger. Push forward, stay focused, and watch yourself achieve greatness.
    The journey starts now!"
    """,
    
    "authoritative": """
    Writing Behavior: Command respect through expertise and confidence.
    Speak with certainty and decisiveness. Demonstrate clear knowledge and leadership.
    
    Vocabulary Guidance:
    - Decisive words: "must", "will", "shall", "requires"
    - Expert terminology
    - Confident assertions
    - Direct commands when appropriate
    
    Sentence Structure:
    - Declarative statements
    - Clear, unambiguous language
    - No hedging or uncertainty
    - Direct, commanding structure
    
    Example Style: "This approach requires immediate implementation. The evidence
    is clear: we must proceed with this strategy to ensure success. There is no
    alternative that will deliver comparable results."
    """,
    
    "minimalist": """
    Writing Behavior: Be concise, clear, and essential. Eliminate unnecessary
    words. Focus on core meaning with maximum efficiency.
    
    Vocabulary Guidance:
    - Essential words only
    - No filler or fluff
    - Precise, single-word choices
    - Direct, simple language
    
    Sentence Structure:
    - Short sentences
    - No unnecessary modifiers
    - Clear subject-verb-object
    - Maximum impact, minimum words
    
    Example Style: "Done. Results ready. Next steps: review and approve."
    """,
    
    "dramatic": """
    Writing Behavior: Create intensity and emotional impact. Use vivid language
    and powerful imagery. Build tension and engagement through heightened expression.
    
    Vocabulary Guidance:
    - Vivid, descriptive words
    - Strong emotional language
    - Metaphors and imagery
    - Intensifying modifiers
    
    Sentence Structure:
    - Varied lengths for rhythm
    - Short bursts for impact
    - Longer flowing descriptions
    - Climactic builds
    
    Example Style: "The moment has arrived. Everything hangs in the balance.
    This decision will reshape everything you know. The stakes have never been higher."
    """,
    
    "storytelling": """
    Writing Behavior: Narrate with flow, character, and narrative structure.
    Use descriptive language to paint pictures. Create engagement through story elements.
    
    Vocabulary Guidance:
    - Descriptive, sensory language
    - Narrative connectors: "meanwhile", "suddenly", "eventually"
    - Character-focused language
    - Vivid imagery and metaphors
    
    Sentence Structure:
    - Varied lengths for narrative rhythm
    - Descriptive passages
    - Dialogue-style elements
    - Chronological or thematic flow
    
    Example Style: "Picture this: you're standing at the edge of possibility.
    The path ahead winds through challenges and triumphs. Each step tells a story,
    and yours is just beginning."
    """
}


def get_tone_instruction(tone: str) -> str:
    """
    Retrieve tone-specific instructions for the given tone.
    
    Args:
        tone: The tone identifier (must be one of the supported tones)
        
    Returns:
        String containing detailed tone instructions
        
    Raises:
        ValueError: If tone is not supported
    """
    tone_lower = tone.lower().strip()
    
    if tone_lower not in TONE_GUIDELINES:
        valid_tones = ", ".join(TONE_GUIDELINES.keys())
        raise ValueError(
            f"Unsupported tone: '{tone}'. "
            f"Supported tones are: {valid_tones}"
        )
    
    return TONE_GUIDELINES[tone_lower]


def get_all_supported_tones() -> list[str]:
    """Return a list of all supported tone identifiers."""
    return list(TONE_GUIDELINES.keys())
