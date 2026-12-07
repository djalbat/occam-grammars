"use strict";

const bnf = `

    document       ::=  ( rule | verticalSpace | error )+ ;

    rule           ::=  entry ( relation entry )+ <END_OF_LINE> ;

    entry          ::=  [sign]<NO_WHITESPACE>[name] 
    
                     |  [name] 
                               
                     ;

    relation       ::=  <END_OF_LINE>* [relation] ;
 
    verticalSpace  ::=  <END_OF_LINE>+ ;

    error.         ::=  . ;

`;

export default bnf;
