"use strict";

import { CommonParser } from "occam-parsers";

import bnf from "./bnf";

export default class CustomGrammarPrecedenceRelationsParser extends CommonParser {
  static bnf = bnf;

  static fromNothing() { return CommonParser.fromNothing(CustomGrammarPrecedenceRelationsParser); }

  static fromBNF(bnf) { return CommonParser.fromBNF(CustomGrammarPrecedenceRelationsParser, bnf); }

  static fromRules(rules) { return CommonParser.fromRules(CustomGrammarPrecedenceRelationsParser, rules); }
}
