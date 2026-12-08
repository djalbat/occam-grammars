"use strict";

const bnf = `

    document       ::=  ( relation | verticalSpace | error )+ ;

    relation       ::=  entry ( operator entry )+ <END_OF_LINE> ;

    entry          ::=  [sign]<NO_WHITESPACE>[name] 
    
                     |  [name] 
                               
                     ;

    operator       ::=  <END_OF_LINE>* [operator] ;
 
    verticalSpace  ::=  <END_OF_LINE>+ ;

    error.         ::=  . ;

`;

export default bnf;
