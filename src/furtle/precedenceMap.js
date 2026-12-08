"use strict";

const precedenceMap = {
  COMPARISON_TERM: -2,
  LOGICAL_TERM: -1,
  NEGATED_TERM: 3
};

export default precedenceMap;
