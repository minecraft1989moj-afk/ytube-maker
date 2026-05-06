import List "mo:core/List";
import Types "types/generator";
import GeneratorApi "mixins/generator-api";

actor {
  let history = List.empty<Types.HistoryEntry>();

  include GeneratorApi(history);
};
