"use strict";

import { CommonLexer, WhitespaceToken, EndOfLineSignificantToken } from "occam-lexers";

import entries from "./entries";

export default class CustomGrammarPrecedenceRelationsLexer extends CommonLexer {
  static entries = entries;

  static EndOfLineToken = EndOfLineSignificantToken;

  static WhitespaceToken = WhitespaceToken;

  static EndOfLineCommentToken = null;

  static SingleLineCommentToken = null;

  static RegularExpressionToken = null;

  static EndOfMultiLineCommentToken = null;

  static StartOfMultiLineCommentToken = null;

  static MiddleOfMultiLineCommentToken = null;

  static SinglyQuotedStringLiteralToken = null;

  static DoublyQuotedStringLiteralToken = null;

  static fromNothing() { return CommonLexer.fromNothing(CustomGrammarPrecedenceRelationsLexer); }

  static fromRules(rules) { return CommonLexer.fromRules(CustomGrammarPrecedenceRelationsLexer, rules); }

  static fromEntries(entries) { return CommonLexer.fromEntries(CustomGrammarPrecedenceRelationsLexer, entries); }
}
