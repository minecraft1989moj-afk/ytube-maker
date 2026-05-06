import List "mo:core/List";
import Types "../types/generator";
import Time "mo:core/Time";
import GeneratorLib "../lib/generator";

mixin (history : List.List<Types.HistoryEntry>) {
  var nextId : Nat = 0;

  /// Generate titles and descriptions for the given request and store in history.
  public func generate(request : Types.GenerationRequest) : async Types.Suggestions {
    let titles = GeneratorLib.generateTitles(request);
    let descriptions = GeneratorLib.generateDescriptions(request);
    let suggestions : Types.Suggestions = { titles; descriptions };

    // Trim history to last 4 entries before adding new one (keep max 5 total)
    while (history.size() >= 5) {
      // Remove oldest: find and remove the entry with smallest id
      let oldest = history.find(func(e : Types.HistoryEntry) : Bool { true });
      switch (oldest) {
        case (?first) {
          // Remove first element by rebuilding the list without it
          let filtered = history.filter(func(e : Types.HistoryEntry) : Bool {
            e.id != first.id
          });
          history.clear();
          history.append(filtered);
        };
        case null {};
      };
    };

    let entry : Types.HistoryEntry = {
      id = nextId;
      request;
      suggestions;
      createdAt = Time.now();
    };
    history.add(entry);
    nextId += 1;

    suggestions;
  };

  /// Return up to last 5 history entries (most recent first).
  public query func getHistory() : async [Types.HistoryEntry] {
    // Return newest first (reverse order)
    history.reverse().toArray();
  };

  /// Clear all generation history.
  public func clearHistory() : async () {
    history.clear();
  };
};
