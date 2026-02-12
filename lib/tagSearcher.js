class TagSearcher {
    constructor() {
      this.stringWords = new StringWords();
    }

    isTextWordsIncludeAllTags(text, tags) {
        text = text.trim().toUpperCase();

        const wordsOfText = this.stringWords.getWordsFromPhrase(text);

        for (let tag of tags) {
            tag = tag.trim().toUpperCase();

            if (isWordsOfTextIncludeTag(wordsOfText, tag) === false) {
                return false;
            }
        }

        function isWordsOfTextIncludeTag(wordsOfText, tag) {
            for (let wordOfText of wordsOfText) {
                if (wordOfText === tag) {
                    return true;
                }
            }

            return false;
        }

        return true;
    }

    getCountIncludedTagsInText(text, tags) {
        text = text.trim().toUpperCase();
  
        const wordsOfText = this.stringWords.getWordsFromPhrase(text);
        
        let countIncludedTags = 0;
  
        for (let tag of tags) {
          tag = tag.trim().toUpperCase();
  
          for (let wordOfText of wordsOfText) {
            if (wordOfText === tag) {
              countIncludedTags++;
            }
          }
        }
  
        return countIncludedTags;
    }

    isTextWordsIncludeAnyTag(text, tags) {
        text = text.trim();
        text = text.toUpperCase();
  
        const wordsOfText = this.stringWords.getWordsFromPhrase(text);
  
        for (let tag of tags) {
          tag = tag.trim();
          tag = tag.toUpperCase();
  
          for (let wordOfText of wordsOfText) {
            if (wordOfText === tag) {
              return true;
            }
          }
        }
  
        return false;
    }

    /**
     * Compare substring of text if it contain all tags.
     * @constructor
     */
    isAllTagsArePartOfText(text, tags) {
        text = text.trim().toUpperCase();
  
        for (let tag of tags) {
          tag = tag.trim().toUpperCase();
  
          if (text.includes(tag) === false) {
            return false;
          }
        }
  
        return true;
    }

    isAnyTagsArePartOfText(text, tags) {
        text = text.trim().toUpperCase();
  
        for (let tag of tags) {
          tag = tag.trim().toUpperCase();
  
          if (text.includes(tag)) {
            return true;
          }
        }
  
        return false;
    }
}