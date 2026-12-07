"use strict";

import { CustomGrammarPrecedenceRelationsLexer, CustomGrammarPrecedenceRelationsParser } from "../../index";  ///

import View from "../view";

export default class CustomGrammarPrecedenceRelationsView extends View {
  static Lexer = CustomGrammarPrecedenceRelationsLexer;

  static Parser = CustomGrammarPrecedenceRelationsParser;

  static readOnly = false;

  static initialContent = `+NEGATION > -LOGIC

`;

  static defaultProperties = {
    className: "custom-grammar precedence-relations",
  };
}
