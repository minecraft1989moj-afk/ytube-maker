import Common "common";

module {
  public type Tone = {
    #professional;
    #casual;
    #humorous;
    #inspirational;
    #clickbait;
  };

  public type TitleLength = {
    #short;   // ~40 chars
    #medium;  // ~60 chars
    #long;    // ~80 chars
  };

  public type GenerationRequest = {
    topic : Text;
    tone : Tone;
    titleLength : TitleLength;
  };

  public type Suggestions = {
    titles : [Text];
    descriptions : [Text];
  };

  public type HistoryEntry = {
    id : Nat;
    request : GenerationRequest;
    suggestions : Suggestions;
    createdAt : Common.Timestamp;
  };
};
