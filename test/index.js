
/* IMPORT */

import {describe} from 'fava';
import isCapturing from '../dist/index.js';

/* MAIN */

describe ( 'RegExp Is Capturing', it => {

  it ( 'handles non-capturing', t => {

    t.false ( isCapturing ( /foo/ ) );
    t.false ( isCapturing ( /a/ ) );
    t.false ( isCapturing ( /^/ ) );
    t.false ( isCapturing ( /$/ ) );
    t.false ( isCapturing ( /\b/ ) );
    t.false ( isCapturing ( /\B/ ) );
    t.false ( isCapturing ( /./ ) );
    t.false ( isCapturing ( /\d/ ) );
    t.false ( isCapturing ( /[a-z]/ ) );
    t.false ( isCapturing ( /[()]/ ) );
    t.false ( isCapturing ( /(?:)/ ) );
    t.false ( isCapturing ( /(?:foo)/ ) );
    t.false ( isCapturing ( /(?:a|b)/ ) );

  });

  it ( 'handles lookarounds without capturing', t => {

    t.false ( isCapturing ( /(?=a)/ ) );
    t.false ( isCapturing ( /(?!a)/ ) );
    t.false ( isCapturing ( /(?<=a)/ ) );
    t.false ( isCapturing ( /(?<!a)/ ) );
    t.false ( isCapturing ( /(?=a)(?!b)(?<=c)(?<!d)/ ) );

  });

  it ( 'handles modifier groups without capturing', t => {

    t.false ( isCapturing ( /(?i:foo)/ ) );
    t.false ( isCapturing ( /(?s:.)/ ) );
    t.false ( isCapturing ( /(?-s:.)/ ) );
    t.false ( isCapturing ( /(?i-s:foo)/ ) );

  });

  it ( 'handles capturing, simple', t => {

    t.true ( isCapturing ( /(a)/ ) );
    t.true ( isCapturing ( /(foo)/ ) );
    t.true ( isCapturing ( /(a)(b)/ ) );
    t.true ( isCapturing ( /a(b)c/ ) );
    t.true ( isCapturing ( /((a))/ ) );
    t.true ( isCapturing ( /a|(b)/ ) );
    t.true ( isCapturing ( /(a)|b/ ) );

  });

  it ( 'handles capturing, named', t => {

    t.true ( isCapturing ( /(?<foo>bar)/ ) );
    t.true ( isCapturing ( /(?<a>b)/ ) );
    t.true ( isCapturing ( /(?<foo>)/ ) );
    t.true ( isCapturing ( /(?<foo>a)(?<bar>b)/ ) );

  });

  it ( 'handles capturing, inside non-capturing', t => {

    t.true ( isCapturing ( /(?:(a))/ ) );
    t.true ( isCapturing ( /(?:a|(b))/ ) );
    t.true ( isCapturing ( /(?i:(a))/ ) );
    t.true ( isCapturing ( /(?s:(a))/ ) );

  });

  it ( 'handles capturing, inside lookarounds', t => {

    t.true ( isCapturing ( /(?=(a))/ ) );
    t.true ( isCapturing ( /(?!(a))/ ) );
    t.true ( isCapturing ( /(?<=(a))/ ) );
    t.true ( isCapturing ( /(?<!(a))/ ) );
    t.true ( isCapturing ( /(?=a(b))/ ) );
    t.true ( isCapturing ( /(?<=a(b))/ ) );

  });

  it ( 'handles capturing, inside quantifiers', t => {

    t.true ( isCapturing ( /(a)?/ ) );
    t.true ( isCapturing ( /(a)??/ ) );
    t.true ( isCapturing ( /(a)+/ ) );
    t.true ( isCapturing ( /(a)+?/ ) );
    t.true ( isCapturing ( /(a)*/ ) );
    t.true ( isCapturing ( /(a)*?/ ) );
    t.true ( isCapturing ( /(a){2}/ ) );
    t.true ( isCapturing ( /(a){2,}/ ) );
    t.true ( isCapturing ( /(a){2,5}/ ) );

  });

  it ( 'handles capturing, inside disjunctions and alternatives', t => {

    t.true ( isCapturing ( /a(b)c|d/ ) );
    t.true ( isCapturing ( /a|b(c)/ ) );
    t.true ( isCapturing ( /a(b|c)d/ ) );
    t.true ( isCapturing ( /(a(b(c|d)))/ ) );

  });

  it ( 'handles capturing, with v flag', t => {

    t.false ( isCapturing ( /[\q{a|b}]/v ) );
    t.true ( isCapturing ( /([\q{a|b}])/v ) );
    t.false ( isCapturing ( /[\q{ab}]/v ) );

  });

});
