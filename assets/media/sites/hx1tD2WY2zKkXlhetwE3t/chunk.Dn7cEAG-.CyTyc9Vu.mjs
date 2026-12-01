import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{ct as t,dt as n,lt as r,ot as i,st as a,ut as o}from"./engine.CJ2sN845.mjs";function s(e){let t=!1,n;return{get value(){return t||=(n=e(),!0),n}}}function c(e,t){return a.variable(...e.flatMap(e=>[`${e}-rgb`,e]),t)}function l(e,t){return`${e} > ${t}, ${e} > .ssr-variant > ${t}`}function u(){return i.current()===i.preview?M.value:j.value}function d(e,t){let n=i.current()===i.preview?M.value:j.value;for(let r of n)o(r,e,t)}var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{r(),f=`--mk-will-change-override`,p=`--mk-will-change-effect-override`,m=`--mk-will-change-filter-override`,h=`--overflow-clip-fallback`,g=`--one-if-corner-shape-supported`,_=[`[data-mk-component-type="DeprecatedRichText"] { cursor: inherit; }`,`
[data-mk-component-type="DeprecatedRichText"] .text-styles-preset-reset {
    --mk-font-family: Inter, Inter Placeholder, sans-serif;
    --mk-font-style: normal;
    --mk-font-weight: 500;
    --mk-text-color: #000;
    --mk-font-size: 16px;
    --mk-letter-spacing: 0;
    --mk-text-transform: none;
    --mk-text-decoration: none;
    --mk-line-height: 1.2em;
    --mk-text-alignment: start;
    --mk-font-open-type-features: normal;
    --font-variation-settings: normal;
}
`,`
[data-mk-component-type="DeprecatedRichText"] p,
[data-mk-component-type="DeprecatedRichText"] div,
[data-mk-component-type="DeprecatedRichText"] h1,
[data-mk-component-type="DeprecatedRichText"] h2,
[data-mk-component-type="DeprecatedRichText"] h3,
[data-mk-component-type="DeprecatedRichText"] h4,
[data-mk-component-type="DeprecatedRichText"] h5,
[data-mk-component-type="DeprecatedRichText"] h6 {
    margin: 0;
    padding: 0;
}
`,`
[data-mk-component-type="DeprecatedRichText"] p,
[data-mk-component-type="DeprecatedRichText"] div,
[data-mk-component-type="DeprecatedRichText"] h1,
[data-mk-component-type="DeprecatedRichText"] h2,
[data-mk-component-type="DeprecatedRichText"] h3,
[data-mk-component-type="DeprecatedRichText"] h4,
[data-mk-component-type="DeprecatedRichText"] h5,
[data-mk-component-type="DeprecatedRichText"] h6,
[data-mk-component-type="DeprecatedRichText"] li,
[data-mk-component-type="DeprecatedRichText"] ol,
[data-mk-component-type="DeprecatedRichText"] ul,
[data-mk-component-type="DeprecatedRichText"] span:not([data-text-fill]) {
    font-family: var(--mk-font-family, Inter, Inter Placeholder, sans-serif);
    font-style: var(--mk-font-style, normal);
    font-weight: var(--mk-font-weight, 400);
    color: var(--mk-text-color, #000);
    font-size: var(--mk-font-size, 16px);
    letter-spacing: var(--mk-letter-spacing, 0);
    text-transform: var(--mk-text-transform, none);
    text-decoration: var(--mk-text-decoration, none);
    line-height: var(--mk-line-height, 1.2em);
    text-align: var(--mk-text-alignment, start);
}
`,`
[data-mk-component-type="DeprecatedRichText"] p:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] div:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h1:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h2:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h3:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h4:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h5:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] h6:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] ol:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] ul:not(:first-child),
[data-mk-component-type="DeprecatedRichText"] .mk-image:not(:first-child) {
    margin-top: var(--mk-paragraph-spacing, 0);
}
`,`
[data-mk-component-type="DeprecatedRichText"] span[data-text-fill] {
    display: inline-block;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`,`
[data-mk-component-type="DeprecatedRichText"] a,
[data-mk-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {
    font-family: var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif));
    font-style: var(--mk-link-font-style, var(--mk-font-style, normal));
    font-weight: var(--mk-link-font-weight, var(--mk-font-weight, 400));
    color: var(--mk-link-text-color, var(--mk-text-color, #000));
    font-size: var(--mk-link-font-size, var(--mk-font-size, 16px));
    text-transform: var(--mk-link-text-transform, var(--mk-text-transform, none));
    text-decoration: var(--mk-link-text-decoration, var(--mk-text-decoration, none));
}
`,`
[data-mk-component-type="DeprecatedRichText"] a:hover,
[data-mk-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {
    font-family: var(--mk-link-hover-font-family, var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--mk-link-hover-font-style, var(--mk-link-font-style, var(--mk-font-style, normal)));
    font-weight: var(--mk-link-hover-font-weight, var(--mk-link-font-weight, var(--mk-font-weight, 400)));
    color: var(--mk-link-hover-text-color, var(--mk-link-text-color, var(--mk-text-color, #000)));
    font-size: var(--mk-link-hover-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px)));
    text-transform: var(--mk-link-hover-text-transform, var(--mk-link-text-transform, var(--mk-text-transform, none)));
    text-decoration: var(--mk-link-hover-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, none)));
}
`,`
[data-mk-component-type="DeprecatedRichText"] a[data-mk-page-link-current],
[data-mk-component-type="DeprecatedRichText"] a[data-mk-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--mk-link-current-font-family, var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--mk-link-current-font-style, var(--mk-link-font-style, var(--mk-font-style, normal)));
    font-weight: var(--mk-link-current-font-weight, var(--mk-link-font-weight, var(--mk-font-weight, 400)));
    color: var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-text-color, #000)));
    font-size: var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px)));
    text-transform: var(--mk-link-current-text-transform, var(--mk-link-text-transform, var(--mk-text-transform, none)));
    text-decoration: var(--mk-link-current-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, none)));
}
`,`
[data-mk-component-type="DeprecatedRichText"] a[data-mk-page-link-current]:hover,
[data-mk-component-type="DeprecatedRichText"] a[data-mk-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--mk-link-hover-font-family, var(--mk-link-current-font-family, var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif))));
    font-style: var(--mk-link-hover-font-style, var(--mk-link-current-font-style, var(--mk-link-font-style, var(--mk-font-style, normal))));
    font-weight: var(--mk-link-hover-font-weight, var(--mk-link-current-font-weight, var(--mk-link-font-weight, var(--mk-font-weight, 400))));
    color: var(--mk-link-hover-text-color, var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-text-color, #000))));
    font-size: var(--mk-link-hover-font-size, var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px))));
    text-transform: var(--mk-link-hover-text-transform, var(--mk-link-current-text-transform, var(--mk-link-text-transform, var(--mk-text-transform, none))));
    text-decoration: var(--mk-link-hover-text-decoration, var(--mk-link-current-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, none))));
}
`,`
[data-mk-component-type="DeprecatedRichText"] strong {
    font-weight: bolder;
}
`,`
[data-mk-component-type="DeprecatedRichText"] em {
    font-style: italic;
}
`,`
[data-mk-component-type="DeprecatedRichText"] .mk-image {
    display: block;
    max-width: 100%;
    height: auto;
}
`,`
[data-mk-component-type="DeprecatedRichText"] ul,
[data-mk-component-type="DeprecatedRichText"] ol {
    display: table;
    width: 100%;
    padding-left: 0;
    margin: 0;
}
`,`
[data-mk-component-type="DeprecatedRichText"] li {
    display: table-row;
    counter-increment: list-item;
    list-style: none;
}
`,`
[data-mk-component-type="DeprecatedRichText"] ol > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: counter(list-item) ".";
    white-space: nowrap;
}
`,`
[data-mk-component-type="DeprecatedRichText"] ul > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: "•";
}
`],v={display:`inline-block`},y=`--mk-text-fill-shadow`,b=`--mk-text-fill-text-shadow`,x={display:`block`},S=[`
        [data-mk-component-type="RichTextContainer"] {
            display: ${t.display};
            flex-direction: ${t.flexDirection};
            justify-content: ${t.justifyContent};
            outline: none;
            flex-shrink: 0;
            /* Stops the variables of an outer text layer from reaching the gradient text fills of
               a text layer nested in it that doesn't set its own. */
            ${y}: initial;
            ${b}: initial;
        }
    `,`
        p.mk-text,
        div.mk-text,
        figure.mk-text,
        h1.mk-text,
        h2.mk-text,
        h3.mk-text,
        h4.mk-text,
        h5.mk-text,
        h6.mk-text,
        ol.mk-text,
        ul.mk-text {
            margin: 0;
            padding: 0;
        }
    `,`
        p.mk-text,
        div.mk-text,
        h1.mk-text,
        h2.mk-text,
        h3.mk-text,
        h4.mk-text,
        h5.mk-text,
        h6.mk-text,
        li.mk-text,
        ol.mk-text,
        ul.mk-text,
        mark.mk-text,
        span.mk-text:not([data-text-fill]) {
            font-family: var(--mk-font-family-preview, var(--mk-blockquote-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--mk-font-style-preview, var(--mk-blockquote-font-style, var(--mk-font-style, normal)));
            font-weight: var(--mk-font-weight-preview, var(--mk-blockquote-font-weight, var(--mk-font-weight, 400)));
            color: var(--mk-blockquote-text-color, var(--mk-text-color, #000));
            font-size: calc(var(--mk-blockquote-font-size, var(--mk-font-size, 16px)) * var(--mk-font-size-scale, 1));
            letter-spacing: var(--mk-blockquote-letter-spacing, var(--mk-letter-spacing, 0));
            text-transform: var(--mk-blockquote-text-transform, var(--mk-text-transform, none));
            text-decoration-line: var(--mk-blockquote-text-decoration, var(--mk-text-decoration, initial));
            text-decoration-style: var(--mk-blockquote-text-decoration-style, var(--mk-text-decoration-style, initial));
            text-decoration-color: var(--mk-blockquote-text-decoration-color, var(--mk-text-decoration-color, initial));
            text-decoration-thickness: var(--mk-blockquote-text-decoration-thickness, var(--mk-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--mk-blockquote-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink, initial));
            text-underline-offset: var(--mk-blockquote-text-decoration-offset, var(--mk-text-decoration-offset, initial));
            line-height: var(--mk-blockquote-line-height, var(--mk-line-height, 1.2em));
            text-align: var(--mk-blockquote-text-alignment, var(--mk-text-alignment, start));
            -webkit-text-stroke-width: var(--mk-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--mk-text-stroke-color, initial);
            -moz-font-feature-settings: var(--mk-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--mk-font-open-type-features, initial);
            font-feature-settings: var(--mk-font-open-type-features, initial);
            font-variation-settings: var(--mk-font-variation-axes-preview, var(--mk-font-variation-axes, normal));
            text-wrap: var(--mk-text-wrap-override, var(--mk-text-wrap));
        }
    `,`
        mark.mk-text,
        p.mk-text,
        div.mk-text,
        h1.mk-text,
        h2.mk-text,
        h3.mk-text,
        h4.mk-text,
        h5.mk-text,
        h6.mk-text,
        li.mk-text,
        ol.mk-text,
        ul.mk-text {
            background-color: var(--mk-blockquote-text-background-color, var(--mk-text-background-color, initial));
            border-radius: var(--mk-blockquote-text-background-radius, var(--mk-text-background-radius, initial));
            corner-shape: var(--mk-blockquote-text-background-corner-shape, var(--mk-text-background-corner-shape, initial));
            padding: var(--mk-blockquote-text-background-padding, var(--mk-text-background-padding, initial));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            p.mk-text,
            div.mk-text,
            h1.mk-text,
            h2.mk-text,
            h3.mk-text,
            h4.mk-text,
            h5.mk-text,
            h6.mk-text,
            li.mk-text,
            ol.mk-text,
            ul.mk-text,
            span.mk-text:not([data-text-fill]) {
                color: ${c([`--mk-blockquote-text-color`,`--mk-text-color`],`#000`)};
                -webkit-text-stroke-color: ${c([`--mk-text-stroke-color`],`initial`)};
            }

            mark.mk-text {
                background-color: ${c([`--mk-blockquote-text-background-color`,`--mk-text-background-color`],`initial`)};
            }
        }
    `,`
        .mk-fit-text .mk-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,`
        strong.mk-text {
            font-family: var(--mk-blockquote-font-family-bold, var(--mk-font-family-bold));
            font-style: var(--mk-blockquote-font-style-bold, var(--mk-font-style-bold));
            font-weight: var(--mk-blockquote-font-weight-bold, var(--mk-font-weight-bold, bolder));
            font-variation-settings: var(--mk-blockquote-font-variation-axes-bold, var(--mk-font-variation-axes-bold));
        }
    `,`
        em.mk-text {
            font-family: var(--mk-blockquote-font-family-italic, var(--mk-font-family-italic));
            font-style: var(--mk-blockquote-font-style-italic, var(--mk-font-style-italic, italic));
            font-weight: var(--mk-blockquote-font-weight-italic, var(--mk-font-weight-italic));
            font-variation-settings: var(--mk-blockquote-font-variation-axes-italic, var(--mk-font-variation-axes-italic));
        }
    `,`
        em.mk-text > strong.mk-text {
            font-family: var(--mk-blockquote-font-family-bold-italic, var(--mk-font-family-bold-italic));
            font-style: var(--mk-blockquote-font-style-bold-italic, var(--mk-font-style-bold-italic, italic));
            font-weight: var(--mk-blockquote-font-weight-bold-italic, var(--mk-font-weight-bold-italic, bolder));
            font-variation-settings: var(--mk-blockquote-font-variation-axes-bold-italic, var(--mk-font-variation-axes-bold-italic));
        }
    `,`
        p.mk-text:not(:first-child),
        div.mk-text:not(:first-child),
        h1.mk-text:not(:first-child),
        h2.mk-text:not(:first-child),
        h3.mk-text:not(:first-child),
        h4.mk-text:not(:first-child),
        h5.mk-text:not(:first-child),
        h6.mk-text:not(:first-child),
        ol.mk-text:not(:first-child),
        ul.mk-text:not(:first-child),
        blockquote.mk-text:not(:first-child),
        table.mk-text:not(:first-child),
        figure.mk-text:not(:first-child),
        .mk-image.mk-text:not(:first-child) {
            margin-top: var(--mk-blockquote-paragraph-spacing, var(--mk-paragraph-spacing, 0));
        }
    `,`
        li.mk-text > ul.mk-text:nth-child(2),
        li.mk-text > ol.mk-text:nth-child(2) {
            margin-top: 0;
        }
    `,`
        .mk-text[data-text-fill] {
            display: ${v.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--mk-blockquote-line-height, var(--mk-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--mk-blockquote-line-height, var(--mk-line-height, 1.3em))) / -2));
            /* An inherited text-shadow would paint on top of the gradient, so layers with shadows
               set these variables to render them as a filter here. Without the variables the
               text-shadow declaration is invalid and keeps inheriting. */
            text-shadow: var(${b});
            filter: var(${y}, initial);
        }
    `,`
        code.mk-text,
        code.mk-text span.mk-text:not([data-text-fill]) {
            font-family: var(--mk-code-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--mk-blockquote-font-style, var(--mk-code-font-style, var(--mk-font-style, normal)));
            font-weight: var(--mk-blockquote-font-weight, var(--mk-code-font-weight, var(--mk-font-weight, 400)));
            color: var(--mk-blockquote-text-color, var(--mk-code-text-color, var(--mk-text-color, #000)));
            font-size: calc(var(--mk-blockquote-font-size, var(--mk-font-size, 16px)) * var(--mk-font-size-scale, 1));
            letter-spacing: var(--mk-blockquote-letter-spacing, var(--mk-letter-spacing, 0));
            line-height: var(--mk-blockquote-line-height, var(--mk-line-height, 1.2em));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.mk-text,
            code.mk-text span.mk-text:not([data-text-fill]) {
                color: ${c([`--mk-blockquote-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
            }
        }
    `,`
        blockquote.mk-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,`
        a.mk-text,
        a.mk-text span.mk-text:not([data-text-fill]),
        span.mk-text[data-nested-link],
        span.mk-text[data-nested-link] span.mk-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--mk-font-family-preview, var(--mk-link-font-family, var(--mk-blockquote-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--mk-font-style-preview, var(--mk-link-font-style, var(--mk-blockquote-font-style, var(--mk-font-style, normal))));
            font-weight: var(--mk-font-weight-preview, var(--mk-link-font-weight, var(--mk-blockquote-font-weight, var(--mk-font-weight, 400))));
            font-size: calc(var(--mk-blockquote-font-size, var(--mk-font-size, 16px)) * var(--mk-font-size-scale, 1));
            text-transform: var(--mk-link-text-transform, var(--mk-blockquote-text-transform, var(--mk-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--mk-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--mk-link-text-background-radius, initial);
            corner-shape: var(--mk-link-text-background-corner-shape, initial);
            padding: var(--mk-link-text-background-padding, initial);
        }
    `,`
        a.mk-text,
        span.mk-text[data-nested-link] {
            color: var(--mk-link-text-color, var(--mk-blockquote-text-color, var(--mk-text-color, #000)));
            text-decoration-line: var(--mk-link-text-decoration, var(--mk-blockquote-text-decoration, var(--mk-text-decoration, initial)));
            text-decoration-style: var(--mk-link-text-decoration-style, var(--mk-blockquote-text-decoration-style, var(--mk-text-decoration-style, initial)));
            text-decoration-color: var(--mk-link-text-decoration-color, var(--mk-blockquote-text-decoration-color, var(--mk-text-decoration-color, initial)));
            text-decoration-thickness: var(--mk-link-text-decoration-thickness, var(--mk-blockquote-text-decoration-thickness, var(--mk-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--mk-link-text-decoration-skip-ink, var(--mk-blockquote-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--mk-link-text-decoration-offset, var(--mk-blockquote-text-decoration-offset, var(--mk-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--mk-link-text-background-color, initial);
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.mk-text,
            span.mk-text[data-nested-link] {
                color: ${c([`--mk-link-text-color`,`--mk-blockquote-text-color`,`--mk-text-color`],`#000`)};
                background-color: ${c([`--mk-link-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--mk-link-text-decoration-color`,`--mk-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
    code.mk-text a.mk-text,
    code.mk-text a.mk-text span.mk-text:not([data-text-fill]),
    code.mk-text span.mk-text[data-nested-link],
    code.mk-text span.mk-text[data-nested-link] span.mk-text:not([data-text-fill]) {
        font-family: var(--mk-code-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--mk-blockquote-font-style, var(--mk-code-font-style, var(--mk-font-style, normal)));
        font-weight: var(--mk-blockquote-font-weight, var(--mk-code-font-weight, var(--mk-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--mk-blockquote-font-size, var(--mk-font-size, 16px)) * var(--mk-font-size-scale, 1));
    }
`,`
    code.mk-text a.mk-text,
    code.mk-text span.mk-text[data-nested-link] {
        color: var(--mk-link-text-color, var(--mk-blockquote-text-color, var(--mk-code-text-color, var(--mk-text-color, #000))));
    }
`,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.mk-text a.mk-text,
        code.mk-text a.mk-text span.mk-text:not([data-text-fill]),
        code.mk-text span.mk-text[data-nested-link],
        code.mk-text span.mk-text[data-nested-link] span.mk-text:not([data-text-fill]) {
            color: ${c([`--mk-link-text-color`,`--mk-blockquote-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
        }
    }
`,`
        /* Linked images keep the radius and padding of their image style. */
        a.mk-text:where(:not(.mk-image)):hover,
        a.mk-text:hover span.mk-text:not([data-text-fill]),
        span.mk-text[data-nested-link]:hover,
        span.mk-text[data-nested-link]:hover span.mk-text:not([data-text-fill]) {
            font-family: var(--mk-font-family-preview, var(--mk-link-hover-font-family, var(--mk-link-font-family, var(--mk-blockquote-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--mk-font-style-preview, var(--mk-link-hover-font-style, var(--mk-link-font-style, var(--mk-blockquote-font-style, var(--mk-font-style, normal)))));
            font-weight: var(--mk-font-weight-preview, var(--mk-link-hover-font-weight, var(--mk-link-font-weight, var(--mk-blockquote-font-weight, var(--mk-font-weight, 400)))));
            font-size: calc(var(--mk-link-hover-font-size, var(--mk-blockquote-font-size, var(--mk-font-size, 16px))) * var(--mk-font-size-scale, 1));
            text-transform: var(--mk-link-hover-text-transform, var(--mk-link-text-transform, var(--mk-blockquote-text-transform, var(--mk-text-transform, none))));
            border-radius: var(--mk-link-hover-text-background-radius, var(--mk-link-text-background-radius, var(--mk-text-background-radius, initial)));
            corner-shape: var(--mk-link-hover-text-background-corner-shape, var(--mk-link-text-background-corner-shape, var(--mk-text-background-corner-shape, initial)));
            padding: var(--mk-link-hover-text-background-padding, var(--mk-link-text-background-padding, var(--mk-text-background-padding, initial)));
        }
    `,`
        a.mk-text:hover,
        span.mk-text[data-nested-link]:hover {
            color: var(--mk-link-hover-text-color, var(--mk-link-text-color, var(--mk-blockquote-text-color, var(--mk-text-color, #000))));
            text-decoration-line: var(--mk-link-hover-text-decoration, var(--mk-link-text-decoration, var(--mk-blockquote-text-decoration, var(--mk-text-decoration, initial))));
            text-decoration-style: var(--mk-link-hover-text-decoration-style, var(--mk-link-text-decoration-style, var(--mk-blockquote-text-decoration-style, var(--mk-text-decoration-style, initial))));
            text-decoration-color: var(--mk-link-hover-text-decoration-color, var(--mk-link-text-decoration-color, var(--mk-blockquote-text-decoration-color, var(--mk-text-decoration-color, initial))));
            text-decoration-thickness: var(--mk-link-hover-text-decoration-thickness, var(--mk-link-text-decoration-thickness, var(--mk-blockquote-text-decoration-thickness, var(--mk-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--mk-link-hover-text-decoration-skip-ink, var(--mk-link-text-decoration-skip-ink, var(--mk-blockquote-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--mk-link-hover-text-decoration-offset, var(--mk-link-text-decoration-offset, var(--mk-blockquote-text-decoration-offset, var(--mk-text-decoration-offset, initial))));
            background-color: var(--mk-link-hover-text-background-color, var(--mk-link-text-background-color, var(--mk-text-background-color, initial)));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        a.mk-text:hover,
        span.mk-text[data-nested-link]:hover {
            color: ${c([`--mk-link-hover-text-color`,`--mk-link-text-color`,`--mk-blockquote-text-color`,`--mk-text-color`],`#000`)};
            background-color: ${c([`--mk-link-hover-text-background-color`,`--mk-link-text-background-color`,`--mk-text-background-color`],`initial`)};
            text-decoration-color: ${c([`--mk-link-hover-text-decoration-color`,`--mk-link-text-decoration-color`,`--mk-text-decoration-color`],`currentcolor`)};
        }
    }
    `,`
        code.mk-text a.mk-text:hover,
        code.mk-text span.mk-text[data-nested-link]:hover {
            color: var(--mk-link-hover-text-color, var(--mk-link-text-color, var(--mk-blockquote-text-color, var(--mk-code-text-color, var(--mk-text-color, #000)))));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.mk-text a.mk-text:hover,
        code.mk-text span.mk-text[data-nested-link]:hover {
            color: ${c([`--mk-link-hover-text-color`,`--mk-link-text-color`,`--mk-blockquote-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
        }
    }
   `,`
        a.mk-text:where(:not(.mk-image))[data-mk-page-link-current],
        a.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]),
        span.mk-text[data-mk-page-link-current],
        span.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]) {
            font-family: var(--mk-font-family-preview, var(--mk-link-current-font-family, var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--mk-font-style-preview, var(--mk-link-current-font-style, var(--mk-link-font-style, var(--mk-font-style, normal))));
            font-weight: var(--mk-font-weight-preview, var(--mk-link-current-font-weight, var(--mk-link-font-weight, var(--mk-font-weight, 400))));
            font-size: calc(var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px))) * var(--mk-font-size-scale, 1));
            text-transform: var(--mk-link-current-text-transform, var(--mk-link-text-transform, var(--mk-text-transform, none)));
            border-radius: var(--mk-link-current-text-background-radius, var(--mk-link-text-background-radius, initial));
            corner-shape: var(--mk-link-current-text-background-corner-shape, var(--mk-link-text-background-corner-shape, initial));
            padding: var(--mk-link-current-text-background-padding, var(--mk-link-text-background-padding, initial));
        }
    `,`
        a.mk-text[data-mk-page-link-current],
        span.mk-text[data-mk-page-link-current] {
            color: var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-text-color, #000)));
            text-decoration-line: var(--mk-link-current-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, initial)));
            text-decoration-style: var(--mk-link-current-text-decoration-style, var(--mk-link-text-decoration-style, var(--mk-text-decoration-style, initial)));
            text-decoration-color: var(--mk-link-current-text-decoration-color, var(--mk-link-text-decoration-color, var(--mk-text-decoration-color, initial)));
            text-decoration-thickness: var(--mk-link-current-text-decoration-thickness, var(--mk-link-text-decoration-thickness, var(--mk-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--mk-link-current-text-decoration-skip-ink, var(--mk-link-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--mk-link-current-text-decoration-offset, var(--mk-link-text-decoration-offset, var(--mk-text-decoration-offset, initial)));
            background-color: var(--mk-link-current-text-background-color, var(--mk-link-text-background-color, var(--mk-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.mk-text[data-mk-page-link-current],
            span.mk-text[data-mk-page-link-current]{
                color: ${c([`--mk-link-current-text-color`,`--mk-link-text-color`,`--mk-text-color`],`#000`)};
                background-color: ${c([`--mk-link-current-text-background-color`,`--mk-link-text-background-color`,`--mk-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--mk-link-current-text-decoration-color`,`--mk-link-text-decoration-color`,`--mk-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
        code.mk-text a.mk-text[data-mk-page-link-current],
        code.mk-text a.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]),
        code.mk-text span.mk-text[data-mk-page-link-current],
        code.mk-text span.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]) {
            font-family: var(--mk-code-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--mk-code-font-style, var(--mk-font-style, normal));
            font-weight: var(--mk-code-font-weight, var(--mk-font-weight, 400));
            color: inherit;
            font-size: calc(var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px))) * var(--mk-font-size-scale, 1));
        }
    `,`
        code.mk-text a.mk-text[data-mk-page-link-current],
        code.mk-text span.mk-text[data-mk-page-link-current] {
            color: var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-code-text-color, var(--mk-text-color, #000))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.mk-text a.mk-text[data-mk-page-link-current],
            code.mk-text a.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]),
            code.mk-text span.mk-text[data-mk-page-link-current],
            code.mk-text span.mk-text[data-mk-page-link-current] span.mk-text:not([data-text-fill]) {
                color: ${c([`--mk-link-current-text-color`,`--mk-link-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
                background-color: ${c([`--mk-link-current-text-background-color`,`--mk-link-text-background-color`,`--mk-text-background-color`],`initial`)};
            }
        }
    `,`
        a.mk-text:where(:not(.mk-image))[data-mk-page-link-current]:hover,
        a.mk-text[data-mk-page-link-current]:hover span.mk-text:not([data-text-fill]),
        span.mk-text[data-mk-page-link-current]:hover,
        span.mk-text[data-mk-page-link-current]:hover span.mk-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--mk-font-family-preview, var(--mk-link-hover-font-family, var(--mk-link-current-font-family, var(--mk-link-font-family, var(--mk-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--mk-font-style-preview, var(--mk-link-hover-font-style, var(--mk-link-current-font-style, var(--mk-link-font-style, var(--mk-font-style, normal)))));
            font-weight: var(--mk-font-weight-preview, var(--mk-link-hover-font-weight, var(--mk-link-current-font-weight, var(--mk-link-font-weight, var(--mk-font-weight, 400)))));
            font-size: calc(var(--mk-link-hover-font-size, var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size, 16px)))) * var(--mk-font-size-scale, 1));
            text-transform: var(--mk-link-hover-text-transform, var(--mk-link-current-text-transform, var(--mk-link-text-transform, var(--mk-text-transform, none))));
            border-radius: var(--mk-link-hover-text-background-radius, var(--mk-link-current-text-background-radius, var(--mk-link-text-background-radius, initial)));
            corner-shape: var(--mk-link-hover-text-background-corner-shape, var(--mk-link-current-text-background-corner-shape, var(--mk-link-text-background-corner-shape, initial)));
            padding: var(--mk-link-hover-text-background-padding, var(--mk-link-current-text-background-padding, var(--mk-link-text-background-padding, initial)));
        }
    `,`
        a.mk-text[data-mk-page-link-current]:hover,
        span.mk-text[data-mk-page-link-current]:hover {
            color: var(--mk-link-hover-text-color, var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-text-color, #000))));
            text-decoration-line: var(--mk-link-hover-text-decoration, var(--mk-link-current-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, initial))));
            text-decoration-style: var(--mk-link-hover-text-decoration-style, var(--mk-link-current-text-decoration-style, var(--mk-link-text-decoration-style, var(--mk-text-decoration-style, initial))));
            text-decoration-color: var(--mk-link-hover-text-decoration-color, var(--mk-link-current-text-decoration-color, var(--mk-link-text-decoration-color, var(--mk-text-decoration-color, initial))));
            text-decoration-thickness: var(--mk-link-hover-text-decoration-thickness, var(--mk-link-current-text-decoration-thickness, var(--mk-link-text-decoration-thickness, var(--mk-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--mk-link-hover-text-decoration-skip-ink, var(--mk-link-current-text-decoration-skip-ink, var(--mk-link-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--mk-link-hover-text-decoration-offset, var(--mk-link-current-text-decoration-offset, var(--mk-link-text-decoration-offset, var(--mk-text-decoration-offset, initial))));
            background-color: var(--mk-link-hover-text-background-color, var(--mk-link-current-text-background-color, var(--mk-link-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.mk-text[data-mk-page-link-current]:hover,
            span.mk-text[data-mk-page-link-current]:hover {
                color: ${c([`--mk-link-hover-text-color`,`--mk-link-current-text-color`,`--mk-link-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
                background-color: ${c([`--mk-link-hover-text-background-color`,`--mk-link-current-text-background-color`,`--mk-link-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--mk-link-hover-text-decoration-color`,`--mk-link-current-text-decoration-color`,`--mk-link-text-decoration-color`,`--mk-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
        code.mk-text a.mk-text[data-mk-page-link-current]:hover,
        code.mk-text span.mk-text[data-mk-page-link-current]:hover {
            color: var(--mk-link-hover-text-color, var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-code-text-color, var(--mk-text-color, #000)))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.mk-text a.mk-text[data-mk-page-link-current]:hover,
            code.mk-text a.mk-text[data-mk-page-link-current]:hover span.mk-text:not([data-text-fill]),
            code.mk-text span.mk-text[data-mk-page-link-current]:hover,
            code.mk-text span.mk-text[data-mk-page-link-current]:hover span.mk-text:not([data-text-fill]) {
                color: ${c([`--mk-link-hover-text-color`,`--mk-link-current-text-color`,`--mk-link-text-color`,`--mk-code-text-color`,`--mk-text-color`],`#000`)};
                background-color: ${c([`--mk-link-hover-text-background-color`,`--mk-link-current-text-background-color`,`--mk-link-text-background-color`],`initial`)};
            }
        }
    `,`
        .mk-image.mk-text {
            display: ${x.display};
            max-width: 100%;
            height: auto;
        }
    `,`
        /* A linked image gets its image style on both the link and the image; only the image draws the border and shadow. */
        a.mk-image.mk-text {
            border: none;
            box-shadow: none;
        }
    `,`
        .text-styles-preset-reset.mk-text {
            --mk-font-family: Inter, Inter Placeholder, sans-serif;
            --mk-font-style: normal;
            --mk-font-weight: 500;
            --mk-text-color: #000;
            --mk-font-size: 16px;
            --mk-letter-spacing: 0;
            --mk-text-transform: none;
            --mk-text-decoration: none;
            --mk-text-decoration-style: none;
            --mk-text-decoration-color: none;
            --mk-text-decoration-thickness: none;
            --mk-text-decoration-skip-ink: none;
            --mk-text-decoration-offset: none;
            --mk-line-height: 1.2em;
            --mk-text-alignment: start;
            --mk-font-open-type-features: normal;
            --mk-text-background-color: initial;
            --mk-text-background-radius: initial;
            --mk-text-background-corner-shape: initial;
            --mk-text-background-padding: initial;
        }
    `,`
        ol.mk-text {
            --list-style-type: decimal;
        }
    `,`
        ul.mk-text,
        ol.mk-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,`
        li.mk-text {
            counter-increment: list-item;
            list-style: "";
            padding-inline-start: 2ch;
        }
    `,`
        ol.mk-text > li.mk-text {
            padding-inline-start: calc(calc(var(${n}, 1) + 1) * 1ch);
        }
    `,`
        ol.mk-text > li.mk-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,`
        ul.mk-text > li.mk-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `,`
        .mk-table-wrapper {
            overflow-x: auto;
        }
    `,`
        table.mk-text,
        .mk-table-wrapper table.mk-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,`
        td.mk-text,
        th.mk-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,`
        ${l(`.mk-text-module[data-width="fill"]`,`:first-child`)} {
            width: 100% !important;
        }
    `],C=`--text-truncation-display-inline-for-safari-16`,w=`--text-truncation-display-none-for-safari-16`,T=`--text-truncation-line-break-for-safari-16`,E=[`div.mk-text`,`p.mk-text`,`h1.mk-text`,`h2.mk-text`,`h3.mk-text`,`h4.mk-text`,`h5.mk-text`,`h6.mk-text`,`ol.mk-text`,`ul.mk-text`,`li.mk-text`,`blockquote.mk-text`,`.mk-text.mk-image`],D=`(background: -webkit-named-image(i))`,O=`(contain-intrinsic-size: inherit)`,k=[`@supports ${D} and (not ${O}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${E.join(`, `)} { display: var(${C}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${E.map(e=>`${e}::after`).join(`, `)} { content: var(${T}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .mk-text.mk-text-module,
        .mk-text.mk-table-wrapper { display: var(${w}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.mk-text[data-text-fill] { display: var(${C}, ${v.display}) }
    }`],A=e=>{let t=[`[data-mk-component-type="Text"] { cursor: inherit; }`,`[data-mk-component-text-autosized] * { white-space: pre; }`,`
[data-mk-component-type="Text"] > * {
    text-align: var(--mk-text-alignment, start);
}`,`
[data-mk-component-type="Text"] span span,
[data-mk-component-type="Text"] p span,
[data-mk-component-type="Text"] h1 span,
[data-mk-component-type="Text"] h2 span,
[data-mk-component-type="Text"] h3 span,
[data-mk-component-type="Text"] h4 span,
[data-mk-component-type="Text"] h5 span,
[data-mk-component-type="Text"] h6 span {
    display: block;
}`,`
[data-mk-component-type="Text"] span span span,
[data-mk-component-type="Text"] p span span,
[data-mk-component-type="Text"] h1 span span,
[data-mk-component-type="Text"] h2 span span,
[data-mk-component-type="Text"] h3 span span,
[data-mk-component-type="Text"] h4 span span,
[data-mk-component-type="Text"] h5 span span,
[data-mk-component-type="Text"] h6 span span {
    display: unset;
}`,`
[data-mk-component-type="Text"] div div span,
[data-mk-component-type="Text"] a div span,
[data-mk-component-type="Text"] span span span,
[data-mk-component-type="Text"] p span span,
[data-mk-component-type="Text"] h1 span span,
[data-mk-component-type="Text"] h2 span span,
[data-mk-component-type="Text"] h3 span span,
[data-mk-component-type="Text"] h4 span span,
[data-mk-component-type="Text"] h5 span span,
[data-mk-component-type="Text"] h6 span span,
[data-mk-component-type="Text"] a {
    font-family: var(--font-family);
    font-style: var(--font-style);
    font-weight: min(calc(var(--mk-font-weight-increase, 0) + var(--font-weight, 400)), 900);
    color: var(--text-color);
    letter-spacing: var(--letter-spacing);
    font-size: var(--font-size);
    text-transform: var(--text-transform);
    --text-decoration: var(--mk-text-decoration-style, solid) var(--mk-text-decoration, none) var(--mk-text-decoration-color, currentcolor) var(--mk-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--mk-text-decoration-skip-ink);
    --text-underline-offset: var(--mk-text-decoration-offset);
    line-height: var(--line-height);
}`,`
[data-mk-component-type="Text"] div div span,
[data-mk-component-type="Text"] a div span,
[data-mk-component-type="Text"] span span span,
[data-mk-component-type="Text"] p span span,
[data-mk-component-type="Text"] h1 span span,
[data-mk-component-type="Text"] h2 span span,
[data-mk-component-type="Text"] h3 span span,
[data-mk-component-type="Text"] h4 span span,
[data-mk-component-type="Text"] h5 span span,
[data-mk-component-type="Text"] h6 span span,
[data-mk-component-type="Text"] a {
    --font-family: var(--mk-font-family);
    --font-style: var(--mk-font-style);
    --font-weight: var(--mk-font-weight);
    --text-color: var(--mk-text-color);
    --letter-spacing: var(--mk-letter-spacing);
    --font-size: var(--mk-font-size);
    --text-transform: var(--mk-text-transform);
    --text-decoration: var(--mk-text-decoration-style, solid) var(--mk-text-decoration, none) var(--mk-text-decoration-color, currentcolor) var(--mk-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--mk-text-decoration-skip-ink);
    --text-underline-offset: var(--mk-text-decoration-offset);
    --line-height: var(--mk-line-height);
}`,`
[data-mk-component-type="Text"] a,
[data-mk-component-type="Text"] a div span,
[data-mk-component-type="Text"] a span span span,
[data-mk-component-type="Text"] a p span span,
[data-mk-component-type="Text"] a h1 span span,
[data-mk-component-type="Text"] a h2 span span,
[data-mk-component-type="Text"] a h3 span span,
[data-mk-component-type="Text"] a h4 span span,
[data-mk-component-type="Text"] a h5 span span,
[data-mk-component-type="Text"] a h6 span span {
    --font-family: var(--mk-link-font-family, var(--mk-font-family));
    --font-style: var(--mk-link-font-style, var(--mk-font-style));
    --font-weight: var(--mk-link-font-weight, var(--mk-font-weight));
    --text-color: var(--mk-link-text-color, var(--mk-text-color));
    --font-size: var(--mk-link-font-size, var(--mk-font-size));
    --text-transform: var(--mk-link-text-transform, var(--mk-text-transform));
    --text-decoration: var(--mk-link-text-decoration-style, var(--mk-text-decoration-style, solid)) var(--mk-link-text-decoration, var(--mk-text-decoration, none)) var(--mk-link-text-decoration-color, var(--mk-text-decoration-color, currentcolor)) var(--mk-link-text-decoration-thickness, var(--mk-text-decoration-thickness, auto));
    --text-decoration-skip-ink: var(--mk-link-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink));
    --text-underline-offset: var(--mk-link-text-decoration-offset, var(--mk-text-decoration-offset));
}`,`
[data-mk-component-type="Text"] a:hover,
[data-mk-component-type="Text"] a div span:hover,
[data-mk-component-type="Text"] a span span span:hover,
[data-mk-component-type="Text"] a p span span:hover,
[data-mk-component-type="Text"] a h1 span span:hover,
[data-mk-component-type="Text"] a h2 span span:hover,
[data-mk-component-type="Text"] a h3 span span:hover,
[data-mk-component-type="Text"] a h4 span span:hover,
[data-mk-component-type="Text"] a h5 span span:hover,
[data-mk-component-type="Text"] a h6 span span:hover {
    --font-family: var(--mk-link-hover-font-family, var(--mk-link-font-family, var(--mk-font-family)));
    --font-style: var(--mk-link-hover-font-style, var(--mk-link-font-style, var(--mk-font-style)));
    --font-weight: var(--mk-link-hover-font-weight, var(--mk-link-font-weight, var(--mk-font-weight)));
    --text-color: var(--mk-link-hover-text-color, var(--mk-link-text-color, var(--mk-text-color)));
    --font-size: var(--mk-link-hover-font-size, var(--mk-link-font-size, var(--mk-font-size)));
    --text-transform: var(--mk-link-hover-text-transform, var(--mk-link-text-transform, var(--mk-text-transform)));
    --text-decoration: var(--mk-link-hover-text-decoration-style, var(--mk-link-text-decoration-style, var(--mk-text-decoration-style, solid))) var(--mk-link-hover-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, none))) var(--mk-link-hover-text-decoration-color, var(--mk-link-text-decoration-color, var(--mk-text-decoration-color, currentcolor))) var(--mk-link-hover-text-decoration-thickness, var(--mk-link-text-decoration-thickness, var(--mk-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--mk-link-hover-text-decoration-skip-ink, var(--mk-link-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink)));
    --text-underline-offset: var(--mk-link-hover-text-decoration-offset, var(--mk-link-text-decoration-offset, var(--mk-text-decoration-offset)));
}`,`
[data-mk-component-type="Text"].isCurrent a,
[data-mk-component-type="Text"].isCurrent a div span,
[data-mk-component-type="Text"].isCurrent a span span span,
[data-mk-component-type="Text"].isCurrent a p span span,
[data-mk-component-type="Text"].isCurrent a h1 span span,
[data-mk-component-type="Text"].isCurrent a h2 span span,
[data-mk-component-type="Text"].isCurrent a h3 span span,
[data-mk-component-type="Text"].isCurrent a h4 span span,
[data-mk-component-type="Text"].isCurrent a h5 span span,
[data-mk-component-type="Text"].isCurrent a h6 span span {
    --font-family: var(--mk-link-current-font-family, var(--mk-link-font-family, var(--mk-font-family)));
    --font-style: var(--mk-link-current-font-style, var(--mk-link-font-style, var(--mk-font-style)));
    --font-weight: var(--mk-link-current-font-weight, var(--mk-link-font-weight, var(--mk-font-weight)));
    --text-color: var(--mk-link-current-text-color, var(--mk-link-text-color, var(--mk-text-color)));
    --font-size: var(--mk-link-current-font-size, var(--mk-link-font-size, var(--mk-font-size)));
    --text-transform: var(--mk-link-current-text-transform, var(--mk-link-text-transform, var(--mk-text-transform)));
    --text-decoration: var(--mk-link-current-text-decoration-style, var(--mk-link-text-decoration-style, var(--mk-text-decoration-style, solid))) var(--mk-link-current-text-decoration, var(--mk-link-text-decoration, var(--mk-text-decoration, none))) var(--mk-link-current-text-decoration-color, var(--mk-link-text-decoration-color, var(--mk-text-decoration-color, currentcolor))) var(--mk-link-current-text-decoration-thickness, var(--mk-link-text-decoration-thickness, var(--mk-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--mk-link-current-text-decoration-skip-ink, var(--mk-link-text-decoration-skip-ink, var(--mk-text-decoration-skip-ink)));
    --text-underline-offset: var(--mk-link-current-text-decoration-offset, var(--mk-link-text-decoration-offset, var(--mk-text-decoration-offset)));
}`],n=[`[data-mk-component-type="Scroll"]::-webkit-scrollbar { display: none; }`,`[data-mk-component-type="ScrollContentWrapper"] > * { position: relative; }`],r=[`[data-mk-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }`,`[data-mk-component-type="NativeScroll"] > * { position: relative; }`,`[data-mk-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }`,`[data-mk-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }`,`[data-mk-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }`,`[data-mk-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }`,`[data-mk-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }`,`[data-mk-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }`],i=[`[data-mk-cursor="pointer"] { cursor: pointer; }`,`[data-mk-cursor="grab"] { cursor: grab; }`,`[data-mk-cursor="grab"]:active { cursor: grabbing; }`],a=[`[data-mk-component-type="Frame"] *, [data-mk-component-type="Stack"] * { pointer-events: auto; }`,`[data-mk-generated] * { pointer-events: unset }`],o=[`[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,`[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,`[data-hide-scrollbars="true"] { scrollbar-width: none; }`],s=`(background: -webkit-named-image(i))`,c=e=>e?[`body { ${f}: none; }`,`@supports ${s} and (not (grid-template-rows: subgrid)) { body { ${f}: transform; } }`]:[`body { ${f}: none; ${p}: none; }`],l=e=>e?[`body { ${m}: none; }`,`@supports ${s} and (not (position-area: top right)) { body { ${m}: filter; } }`]:[`body { ${m}: none; }`],u=e=>e?a:[],d=`@supports (not (overflow: clip)) {
        :root { ${h}: hidden; }
    }`,v=`@supports (corner-shape: superellipse(2)) { :root { ${g}: 1 } }`;return[...c(e),...l(e),`[data-mk-component-type] { position: absolute; }`,...t,...S,..._,`
[data-mk-component-type="Stack"]:not([data-mk-generated]) > *,
[data-mk-component-type="Stack"]:not([data-mk-generated]) > [data-mk-component-type] {
    position: relative;
}`,`
NavigationContainer
[data-mk-component-type="NavigationContainer"] > *,
[data-mk-component-type="NavigationContainer"] > [data-mk-component-type] {
    position: relative;
}`,...n,...r,`[data-mk-component-type="PageContentWrapper"] > *, [data-mk-component-type="PageContentWrapper"] > [data-mk-component-type] { position: relative; }`,`[data-mk-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }`,`[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }`,...i,...u(e),`.svgContainer svg { display: block; }`,`[data-reset="button"] {
        border-width: 0;
        padding: 0;
        background: none;
}`,...o,d,`.mk-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }`,...k,v]},j=/* @__PURE__ */ s(()=>A(!1)),M=/* @__PURE__ */ s(()=>A(!0))})))()}N();export{M as combinedCSSRulesForPreview,u as getCombinedCSSRules,d as injectComponentCSSRulesWithSheet};
//# sourceMappingURL=chunk.Dn7cEAG-.CyTyc9Vu.mjs.map