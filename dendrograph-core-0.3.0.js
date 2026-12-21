/*! dendrograph-core | MIT License | https://github.com/mugeikug/dendrograph */
function e(e, t) {
	let n = [...t.filter((e) => e.tag === void 0), ...t.filter((e) => e.tag !== void 0)], r = (e) => {
		let t = e.isTriangle ? 1 : e.children.length, i = Array.from({ length: t }, () => ({}));
		for (let { specs: t, tag: r } of n) (r === void 0 || r === e.branchTag) && i.forEach((e, n) => Object.assign(e, t.length === 1 ? t[0] : t[n]));
		i.some((e) => e.widthPt !== void 0 || e.lineType !== void 0) && (e.branchStyles = i), e.children.forEach(r);
	};
	n.length > 0 && r(e);
}
function t(e, t, n) {
	let r = e.branchStyles?.[t];
	return {
		widthPt: r?.widthPt ?? n,
		lineType: r?.lineType ?? "solid"
	};
}
function n(e) {
	if (e.label.length > 0 || e.isTriangle || e.children.length < 2) return -1;
	let t = e.children.flatMap((t, n) => e.branchStyles?.[n]?.lineType === "none" ? [] : [n]);
	return t.length === 1 ? t[0] : -1;
}
function r(e, r, i = () => !1) {
	let a = [], o = (e, a, o) => {
		let s = i(e.node.path) ? -1 : n(e.node);
		if (s < 0) return -1;
		let c = t(e.node, s, r);
		return c.widthPt === a && c.lineType === o ? s : -1;
	}, s = (e, n) => {
		e.children.forEach((i, c) => {
			let { widthPt: l, lineType: u } = t(e.node, c, r), d = u === "none" ? -1 : o(i, l, u);
			if (u !== "none" && c !== n) {
				let t = i;
				for (let e = d; e >= 0; e = o(t, l, u)) t = t.children[e];
				a.push({
					from: e,
					to: t,
					widthPt: l,
					lineType: u
				});
			}
			s(i, d);
		});
	};
	return s(e, -1), a;
}
var i = class extends Error {
	position;
	messageEn;
	constructor(e, t, n) {
		super(e), this.name = "ParseError", this.messageEn = t, this.position = n;
	}
}, a = /[\s[\]]/;
function o(e) {
	let t = [], n = /([_^])(\{[^}]*\}|\S+)|\\(it|bf)\{([^}]*)\}/g, r = 0, i;
	for (; i = n.exec(e);) {
		if (i.index > r && t.push({
			text: e.slice(r, i.index),
			script: "normal"
		}), i[1]) {
			let e = i[1], n = i[2];
			n.startsWith("{") && n.endsWith("}") && (n = n.slice(1, -1)), n.length > 0 && t.push({
				text: n,
				script: e === "_" ? "sub" : "sup"
			});
		} else {
			let e = i[4];
			e.length > 0 && t.push({
				text: e,
				script: i[3] === "it" ? "italic" : "bold"
			});
		}
		r = n.lastIndex;
	}
	return r < e.length && t.push({
		text: e.slice(r),
		script: "normal"
	}), t;
}
function s(e) {
	let t = [], n = 0, r = 0, i = (r) => {
		if (r <= n) return;
		let i = e.slice(n, r).replace(/\\\$/g, "$");
		t.push(...o(i));
	};
	for (; r < e.length;) {
		let a = e[r];
		if (a === "\\") {
			r += 2;
			continue;
		}
		if (a === "$") {
			let a = e[r + 1] === "$", o = a ? "$$" : "$", s = r + o.length, c = s, l = -1;
			for (; c < e.length;) {
				if (e[c] === "\\") {
					c += 2;
					continue;
				}
				if (e.startsWith(o, c)) {
					l = c;
					break;
				}
				c++;
			}
			if (l === -1) {
				r++;
				continue;
			}
			i(r), t.push({
				text: e.slice(s, l),
				script: "math",
				display: a
			}), r = l + o.length, n = r;
			continue;
		}
		r++;
	}
	return i(e.length), t;
}
function c(e) {
	for (; e.pos < e.input.length && /\s/.test(e.input[e.pos]);) e.pos++;
}
function l(e) {
	let t = e.pos;
	for (; e.pos < e.input.length;) {
		let t = e.input[e.pos];
		if (t === "\\") {
			e.pos += 2;
			continue;
		}
		if (t === "{") {
			let t = e.pos;
			e.pos++;
			let n = 1;
			for (; e.pos < e.input.length && n > 0;) e.input[e.pos] === "{" ? n++ : e.input[e.pos] === "}" && n--, e.pos++;
			if (n > 0) throw new i("\"{\" に対応する \"}\" がありません", "\"{\" has no matching \"}\"", t);
			continue;
		}
		if (t === "$") {
			let t = e.pos, n = e.input[e.pos + 1] === "$" ? "$$" : "$";
			e.pos += n.length;
			let r = !1;
			for (; e.pos < e.input.length;) {
				if (e.input[e.pos] === "\\") {
					e.pos += 2;
					continue;
				}
				if (e.input.startsWith(n, e.pos)) {
					e.pos += n.length, r = !0;
					break;
				}
				e.pos++;
			}
			r || (e.pos = t + 1);
			continue;
		}
		if (a.test(t)) break;
		e.pos++;
	}
	return e.input.slice(t, e.pos);
}
function u(e) {
	if (e.length < 2 || e[0] !== "{" || e[e.length - 1] !== "}") return e;
	let t = 0;
	for (let n = 0; n < e.length; n++) if (e[n] === "{") t++;
	else if (e[n] === "}" && (t--, t === 0)) return n === e.length - 1 ? e.slice(1, -1) : e;
	return e;
}
function d(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\") {
			n++;
			continue;
		}
		if (r === "{") t++;
		else if (r === "}") t--;
		else if (r === "~" && t === 0) return {
			rest: e.slice(0, n).replace(/\\~/g, "~"),
			arrowTag: u(e.slice(n + 1))
		};
	}
	return { rest: e.replace(/\\~/g, "~") };
}
function f(e) {
	let t = [], n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a === "\\") {
			i++;
			continue;
		}
		if (a === "$") {
			let t = e[i + 1] === "$" ? "$$" : "$", n = e.indexOf(t, i + t.length);
			n >= 0 && (i = n + t.length - 1);
			continue;
		}
		a === "{" ? r++ : a === "}" ? r-- : a === " " && r === 0 && (t.push(e.slice(n, i)), n = i + 1);
	}
	return t.push(e.slice(n)), t.map(u).join(" ");
}
var p = ["△", "▲"];
function m(e, t) {
	let { rest: n, arrowTag: r } = d(e), i = n, a = !1;
	if (t) {
		for (let e of p) if (i.endsWith(e)) {
			a = !0, i = i.slice(0, -e.length);
			break;
		}
		!a && i.endsWith("!") && (a = !0, i = i.slice(0, -1));
	}
	return i = u(i), {
		rest: i,
		isTriangle: a,
		arrowTag: r
	};
}
function h(e) {
	let t = /^@(?:\{([^{}]*)\}|([^\s[\]{}\\@]+))/.exec(e.input.slice(e.pos, e.pos + 200));
	if (!t) {
		if (e.input[e.pos] !== "@") return;
		throw new i("\"]@\" の後に名前(番号など)が必要です", "A name (such as a number) is needed after \"]@\"", e.pos);
	}
	return e.pos += t[0].length, (t[1] ?? t[2]).trim();
}
function g(e, t) {
	if (e.input[e.pos] !== "[") throw new i("\"[\" が必要です", "\"[\" expected", e.pos);
	e.pos++;
	let n = /\s/.test(e.input[e.pos] ?? "");
	c(e);
	let { rest: r, isTriangle: a, arrowTag: o } = m(n ? "" : l(e), !0), u = s(r);
	if (c(e), a) {
		let n = 1, r = e.pos;
		for (; e.pos < e.input.length && n > 0;) {
			let t = e.input[e.pos];
			if (t === "[") n++;
			else if (t === "]" && (n--, n === 0)) break;
			e.pos++;
		}
		if (e.input[e.pos] !== "]") throw new i("\"]\" が閉じられていません", "A closing \"]\" is missing", e.pos);
		let a = f(e.input.slice(r, e.pos).trim().replace(/\s+/g, " "));
		e.pos++;
		let c = h(e);
		return {
			path: t,
			label: u,
			children: [],
			isTriangle: !0,
			triangleYield: a.length > 0 ? s(a) : void 0,
			arrowTag: o,
			...c !== void 0 && { branchTag: c }
		};
	}
	let d = [];
	for (;;) {
		if (c(e), e.pos >= e.input.length) throw new i("\"]\" が閉じられていません", "A closing \"]\" is missing", e.pos);
		if (e.input[e.pos] === "]") {
			e.pos++;
			break;
		}
		if (e.input[e.pos] === "[") d.push(g(e, `${t}-${d.length}`));
		else {
			let n = e.pos, r = l(e);
			if (r.length === 0) throw new i(`予期しない文字です: "${e.input[e.pos]}"`, `Unexpected character: "${e.input[e.pos]}"`, n);
			let { rest: a, arrowTag: o } = m(r, !1);
			d.push({
				path: `${t}-${d.length}`,
				label: s(a),
				children: [],
				isTriangle: !1,
				arrowTag: o
			});
		}
	}
	let p = h(e);
	return {
		path: t,
		label: u,
		children: d,
		isTriangle: !1,
		arrowTag: o,
		...p !== void 0 && { branchTag: p }
	};
}
var _ = /\\linestyle\s*\[\s*(\w+)\s*,\s*(\w+)\s*,\s*(\w+)\s*,\s*([\d.]+)\s*pt\s*,\s*(\w+)\s*\]\s*\{([^}]*)\}/y, ee = ["curve", "square"], v = ["arrow", "none"], y = [
	"solid",
	"dashed",
	"dotted"
];
function b(e, t, n, r, a) {
	if (!t.includes(e)) throw new i(`\\linestyle の${n}は ${t.join(" / ")} のいずれかである必要があります: "${e}"`, `The ${r} in \\linestyle must be one of ${t.join(" / ")}: "${e}"`, a);
	return e;
}
function te(e) {
	_.lastIndex = e.pos;
	let t = _.exec(e.input);
	if (!t) return null;
	let n = e.pos, [, r, i, a, o, s, c] = t, l = {
		shape: b(r, ee, "形状(1番目)", "shape (1st)", n),
		headTo: b(i, v, "to側マーカー(2番目)", "to-marker (2nd)", n),
		headFrom: b(a, v, "from側マーカー(3番目)", "from-marker (3rd)", n),
		widthPt: Number.parseFloat(o),
		lineType: b(s, y, "線種(5番目)", "line type (5th)", n)
	};
	return e.pos = _.lastIndex, {
		tag: c,
		spec: l
	};
}
var x = /\\treesize\s*\[([^[\]]*)\]/y, S = /\\branchstyle((?:\s*\[[^[\]]*\])+)(?:\s*\{([^{}]*)\})?/y, ne = /^(\d+(?:\.\d+)?|\.\d+)\s*%$/, re = /^(\d+(?:\.\d+)?|\.\d+)\s*pt$/, C = [...y, "none"];
function ie(e) {
	x.lastIndex = e.pos;
	let t = x.exec(e.input);
	if (!t) return null;
	let n = t[1].split(",").map((e) => e.trim()).map((t) => {
		if (t === "") return;
		let n = Number(ne.exec(t)?.[1]) / 100;
		if (n > 0) return n;
		throw new i(`\\treesize には 80% のように0より大きい割合を書いてください: "${t}"`, `\\treesize takes percentages above 0, such as 80%: "${t}"`, e.pos);
	});
	if (n.length > 2) throw new i("\\treesize に書けるのは [縦, 横] の2つまでです", "\\treesize takes at most two values: [height, width]", e.pos);
	e.pos = x.lastIndex;
	let r = {};
	return n[0] !== void 0 && (r.height = n[0]), n[1] !== void 0 && (r.width = n[1]), r;
}
function ae(e, t) {
	let n = {};
	for (let r of e.split(",").map((e) => e.trim())) {
		if (r === "") continue;
		let e = Number(re.exec(r)?.[1]);
		if (e > 0 && n.widthPt === void 0) n.widthPt = e;
		else if (C.includes(r) && n.lineType === void 0) n.lineType = r;
		else throw new i(`\\branchstyle の [ ] には、太さ(2pt など)と線種(${C.join(" / ")})を1つずつ書けます: "${r}"`, `Each [ ] in \\branchstyle takes one width (such as 2pt) and one line type (${C.join(" / ")}): "${r}"`, t);
	}
	return n;
}
function oe(e) {
	S.lastIndex = e.pos;
	let t = S.exec(e.input);
	if (!t) return null;
	let n = [...t[1].matchAll(/\[([^[\]]*)\]/g)].map((t) => ae(t[1], e.pos));
	return e.pos = S.lastIndex, t[2] === void 0 ? { specs: n } : {
		specs: n,
		tag: t[2].trim()
	};
}
function w(t) {
	let n = {
		input: t,
		pos: 0
	};
	if (c(n), n.pos >= n.input.length) throw new i("入力が空です", "The input is empty", n.pos);
	let r = g(n, "0"), a = /* @__PURE__ */ new Map(), o = [], s = {};
	for (;;) {
		c(n);
		let e = te(n);
		if (e) {
			a.set(e.tag, e.spec);
			continue;
		}
		let t = ie(n);
		if (t) {
			Object.assign(s, t);
			continue;
		}
		let r = oe(n);
		if (!r) break;
		o.push(r);
	}
	if (n.pos < n.input.length) {
		let e = n.input.slice(n.pos, n.pos + 20);
		throw new i(`余分な文字があります: "${e}"`, `Unexpected text after the tree: "${e}"`, n.pos);
	}
	return e(r, o), {
		tree: r,
		lineStyles: a,
		treeSize: s,
		branchWidthPt: o.filter((e) => e.tag === void 0 && e.specs.length === 1 && e.specs[0].widthPt !== void 0).at(-1)?.specs[0].widthPt
	};
}
function se(e) {
	return w(e).tree;
}
function ce(e) {
	return e.isTriangle || e.children.length === 0;
}
function T(e) {
	return e ? e.map((e) => e.text).join("") : "";
}
var E = {
	fontSize: 16,
	rowHeight: 56,
	siblingGap: 24,
	minNodeWidth: 24,
	labelGap: 6,
	triangleHeight: 36,
	measureText: (e, t) => {
		let n = 0;
		for (let r of e) n += /[　-鿿＀-￯]/.test(r) ? t : t * .56;
		return n;
	},
	branchWidthPt: 1
};
function D(e) {
	return (e ?? []).some((e) => e.script === "math");
}
function O(e, t) {
	return e.script === "math" && t.measureMath ? t.measureMath(e.text, e.display ?? !1, t.fontSize).widthPx : t.measureText(e.text, t.fontSize);
}
function k(e, t) {
	return e.reduce((e, n) => e + O(n, t), 0);
}
function A(e, t) {
	if (e.label.length === 0) return 0;
	let n = D(e.label) ? k(e.label, t) : t.measureText(T(e.label), t.fontSize);
	return Math.max(t.minNodeWidth, n + 12);
}
function j(e, t) {
	let n = e.triangleYield ?? [], r = D(n) ? k(n, t) : t.measureText(T(n), t.fontSize);
	return Math.max(t.minNodeWidth, r + 12);
}
function M(e, t) {
	if (!t.measureMath) return 0;
	let n = 0;
	for (let r of e.label) {
		if (r.script !== "math") continue;
		let e = t.measureMath(r.text, r.display ?? !1, t.fontSize).heightPx;
		e > n && (n = e);
	}
	return n;
}
function N(e) {
	let t = e.labelGap + e.triangleHeight + e.fontSize * 1.3;
	return Math.max(1, Math.ceil(t / e.rowHeight));
}
function le(e, t, n) {
	let r = 0, i = Math.min(e.right.length, t.left.length);
	for (let a = 0; a < i; a++) {
		let i = e.right[a] + n - t.left[a];
		i > r && (r = i);
	}
	let a = Math.max(e.left.length, r === 0 ? t.left.length : r + t.left.length);
	for (let n = 0; n < a; n++) {
		let i = n < t.left.length ? t.left[n] + r : void 0, a = n < t.right.length ? t.right[n] + r : void 0;
		i !== void 0 && (e.left[n] = e.left[n] === void 0 ? i : Math.min(e.left[n], i)), a !== void 0 && (e.right[n] = e.right[n] === void 0 ? a : Math.max(e.right[n], a));
	}
	return r;
}
function P(e, t) {
	let n = A(e, t);
	if (e.isTriangle) {
		let r = j(e, t), i = {
			node: e,
			localX: 0,
			width: Math.max(n, r),
			children: []
		}, a = [-n / 2], o = [n / 2];
		for (let e = 0; e < N(t); e++) a.push(-r / 2), o.push(r / 2);
		return {
			root: i,
			contours: {
				left: a,
				right: o
			}
		};
	}
	if (ce(e)) return {
		root: {
			node: e,
			localX: 0,
			width: n,
			children: []
		},
		contours: {
			left: [-n / 2],
			right: [n / 2]
		}
	};
	let r = n, i = e.children.map((e) => P(e, t)), a = {
		left: [],
		right: []
	}, o = [];
	for (let e of i) o.push(le(a, e.contours, t.siblingGap));
	let s = i.map((e, t) => F(e.root, o[t])), c = (s[0].localX + s[s.length - 1].localX) / 2, l = {
		node: e,
		localX: 0,
		width: r,
		children: s.map((e) => F(e, -c))
	}, u = ue(l, t);
	if (u) return {
		root: u,
		contours: de(u, t)
	};
	let d = {
		left: [-r / 2],
		right: [r / 2]
	};
	for (let e = 0; e < a.left.length; e++) d.left[e + 1] = a.left[e] - c, d.right[e + 1] = a.right[e] - c;
	return {
		root: l,
		contours: d
	};
}
function ue(e, t) {
	let r = e.node.label.length > 0 ? t.rowHeight - t.fontSize - t.labelGap : t.rowHeight;
	if (r <= 0 || e.children.length < 2) return null;
	let i = !1, a = (e, o, s) => {
		let c = n(e.node), l = s * (r + o * t.rowHeight) - e.localX;
		return c < 0 ? l * s <= 0 ? e : (i = !0, F(e, l)) : {
			...e,
			children: e.children.map((e, t) => t === c ? a(e, o + 1, s) : e)
		};
	}, o = e.children.length - 1, s = e.children.map((e, t) => (t === 0 || t === o) && n(e.node) >= 0 ? a(e, 0, e.localX / r) : e);
	return i ? {
		...e,
		children: s
	} : null;
}
function de(e, t) {
	let n = {
		left: [],
		right: []
	}, r = (e, t, r) => {
		n.left[e] = Math.min(n.left[e] ?? Infinity, t - r / 2), n.right[e] = Math.max(n.right[e] ?? -Infinity, t + r / 2);
	}, i = (e, n) => {
		if (r(n, e.localX, A(e.node, t)), e.node.isTriangle) for (let i = 1; i <= N(t); i++) r(n + i, e.localX, j(e.node, t));
		e.children.forEach((e) => i(e, n + 1));
	};
	return i(e, 0), n;
}
function F(e, t) {
	return {
		node: e.node,
		localX: e.localX + t,
		width: e.width,
		children: e.children.map((e) => F(e, t))
	};
}
function I(e, t, n, r, i, a) {
	let o = {
		node: e.node,
		x: e.localX + n,
		y: i[t],
		width: e.width,
		depth: t,
		rowBelow: i[t + 1] - i[t],
		children: e.children.map((e) => I(e, t + 1, n, r, i, a))
	};
	return a.set(e.node.path, o), o;
}
function fe(e, t) {
	let n = [], r = 0;
	function i(e, a) {
		a > r && (r = a);
		let o = M(e, t);
		if (o > 0) {
			let r = o + t.labelGap + t.fontSize * (e.isTriangle ? 1 : .5);
			r > (n[a] ?? 0) && (n[a] = r);
		}
		for (let t of e.children) i(t, a + 1);
	}
	i(e, 0);
	let a = [0];
	for (let e = 1; e <= r + 1; e++) a[e] = a[e - 1] + Math.max(t.rowHeight, n[e - 1] ?? 0);
	return a;
}
function pe(e, t = {}) {
	let n = {
		...E,
		...t
	}, { root: r, contours: i } = P(e, n), a = Math.min(...i.left), o = -a, s = fe(e, n), c = /* @__PURE__ */ new Map(), l = I(r, 0, o, n, s, c), u = Math.max(...i.right) - a, d = 0;
	for (let e of c.values()) {
		let t = M(e.node, n), r = t > 0 ? e.y + t : e.y + n.fontSize, i = e.node.isTriangle ? Math.max(r + n.labelGap + n.triangleHeight, e.y + e.rowBelow) + n.fontSize * 1.3 : r + n.fontSize * .3;
		i > d && (d = i);
	}
	return {
		root: l,
		width: u,
		height: d,
		nodesByPath: c
	};
}
function me(e) {
	let t = /* @__PURE__ */ new Map(), n = 0;
	function r(e, i) {
		let a = n++;
		if (e.arrowTag) {
			let n = t.get(e.arrowTag) ?? [];
			n.push({
				node: e,
				depth: i,
				order: a
			}), t.set(e.arrowTag, n);
		}
		for (let t of e.children) r(t, i + 1);
	}
	r(e, 0);
	let i = [];
	for (let [e, n] of t) {
		if (n.length < 2) continue;
		let t = [...n].sort((e, t) => e.depth === t.depth ? t.order - e.order : t.depth - e.depth);
		for (let n = 0; n < t.length - 1; n++) {
			let r = t[n], a = t[n + 1];
			i.push({
				id: `${r.node.path}->${a.node.path}`,
				fromPath: r.node.path,
				toPath: a.node.path,
				tag: e
			});
		}
	}
	return i;
}
var L = {
	shape: "curve",
	headTo: "arrow",
	headFrom: "none",
	lineType: "solid"
}, he = 3 / 4;
function ge(e) {
	return e / he;
}
function _e(e, t) {
	if (e !== "solid") return e === "dashed" ? `${t * 4} ${t * 2.5}` : `0 ${t * 2.5}`;
}
function R(e, t, n) {
	let r = t.get(e);
	return {
		shape: r?.shape ?? L.shape,
		headTo: r?.headTo ?? L.headTo,
		headFrom: r?.headFrom ?? L.headFrom,
		widthPx: ge(r?.widthPt ?? n),
		lineType: r?.lineType ?? L.lineType
	};
}
function z(e, t, n = 1, r = 1) {
	let i = t[e.node.path];
	return {
		x: (e.x + (i?.dx ?? 0)) * n,
		y: (e.y + (i?.dy ?? 0)) * r
	};
}
function B(e, t, n = !0) {
	let r = n ? e + t.fontSize : e;
	return {
		topY: e,
		labelY: r,
		childEdgeY: n ? r + t.labelGap : e
	};
}
function V(e, t, n) {
	let { childEdgeY: r } = B(t, n, e.node.label.length > 0), i = M(e.node, n);
	return i > 0 ? Math.max(r, t + i + n.labelGap) : r;
}
function H(e, t, n, r = 1) {
	let i = V(e, t, n), a = Math.max(t + e.rowBelow * r, i + ve);
	return {
		apexY: i,
		baseY: a,
		yieldTextY: a + n.fontSize
	};
}
var ve = 4;
function ye(e, t, n) {
	return r(e.root, n.branchWidthPt, (e) => e in t);
}
var be = 4, U = .5, xe = 7, W = /* @__PURE__ */ new Map();
function G(e, t) {
	let n = W.get(e);
	if (n) return n;
	let r = t();
	return W.size >= 500 && W.delete(W.keys().next().value), W.set(e, r), r;
}
var K = (e) => `${e.x},${e.y}`, q = /* @__PURE__ */ new WeakMap();
function Se(e) {
	let t = q.get(e);
	return t === void 0 && (t = [
		e.minX,
		e.maxX,
		e.boxes.map((e) => `${e.x1},${e.y1},${e.x2},${e.y2}`).join(";"),
		e.segments.map((e) => `${e.a.x},${e.a.y},${e.b.x},${e.b.y}`).join(";")
	].join("|"), q.set(e, t)), t;
}
var J = 340 * Math.PI / 180, Ce = .6;
function Y(e, t) {
	let n = Math.max(e.lambda, .001);
	return e.theta / (1 - n * (1 - Math.exp(-1 / n))) * (t - n * (1 - Math.exp(-t / n)));
}
function X(e, t) {
	let n = [{
		x: 0,
		y: 0
	}], r = 0, i = 0;
	for (let a = 0; a < t; a++) {
		let o = Y(e, (a + .5) / t);
		r += Math.cos(o) / t, i += Math.sin(o) / t, n.push({
			x: r,
			y: i
		});
	}
	return n;
}
function Z(e, t, n) {
	let r = n[n.length - 1], i = Math.hypot(t.x - e.x, t.y - e.y) / Math.max(1e-9, Math.hypot(r.x, r.y)), a = Math.atan2(t.y - e.y, t.x - e.x) - Math.atan2(r.y, r.x), o = Math.cos(a) * i, s = Math.sin(a) * i;
	return {
		rot: a,
		scale: i,
		map: (t) => ({
			x: e.x + o * t.x - s * t.y,
			y: e.y + s * t.x + o * t.y
		})
	};
}
function Q(e, t, n, r = 96) {
	let i = X(n, r), { map: a } = Z(e, t, i);
	return i.map(a);
}
function we(e, t, n) {
	return Q(e, t, n, 96)[48];
}
function Te(e) {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += Math.hypot(e[n].x - e[n - 1].x, e[n].y - e[n - 1].y);
	return t;
}
function Ee(e, t) {
	return Math.min(.3, e / (4 * Math.max(1, t)));
}
function $(e, t, n, r) {
	let i = {
		theta: n,
		lambda: .15
	};
	for (let a = 0; a < 2; a++) i = {
		theta: n,
		lambda: Ee(Te(Q(e, t, i, 32)), r)
	};
	return i;
}
function De(e, t, n) {
	let r = Math.max(2, Math.ceil(Math.abs(n.theta) / (Math.PI / 4))), i = X(n, r * 24), { rot: a, scale: o, map: s } = Z(e, t, i), c = o / r, l = [];
	for (let o = 0; o < r; o++) {
		let u = Y(n, o / r) + a, d = Y(n, (o + 1) / r) + a, f = Math.abs(d - u), p = f < 1e-6 ? c / 3 : 4 / 3 * c * Math.tan(f / 4) / f, m = o === 0 ? e : s(i[o * 24]), h = o === r - 1 ? t : s(i[(o + 1) * 24]);
		l.push({
			c1: {
				x: m.x + p * Math.cos(u),
				y: m.y + p * Math.sin(u)
			},
			c2: {
				x: h.x - p * Math.cos(d),
				y: h.y - p * Math.sin(d)
			},
			to: h
		});
	}
	return l;
}
function Oe(e, t, n) {
	return `M ${e.x},${e.y}` + De(e, t, n).map((e) => ` C ${e.c1.x},${e.c1.y} ${e.c2.x},${e.c2.y} ${e.to.x},${e.to.y}`).join("");
}
function ke(e, t, n, r) {
	return G(`fit|${K(e)}|${K(t)}|${K(n)}|${r.theta}|${r.lambda}`, () => Ae(e, t, n, r));
}
function Ae(e, t, n, r) {
	let i = t.x - e.x, a = t.y - e.y, o = i * i + a * a;
	if (o < 1e-9) return r;
	let s = n.x - e.x, c = n.y - e.y, l = (s * i + c * a) / o, u = (c * i - s * a) / o, d = (e, t, n) => {
		let i = X({
			theta: e,
			lambda: t
		}, n), a = i[n / 2], o = i[n], s = o.x * o.x + o.y * o.y, c = (a.x * o.x + a.y * o.y) / s, d = (a.y * o.x - a.x * o.y) / s;
		return (c - l) ** 2 + (d - u) ** 2 + 1e-5 * ((e - r.theta) ** 2 + (t - r.lambda) ** 2);
	}, f = {
		theta: r.theta,
		lambda: r.lambda,
		c: d(r.theta, r.lambda, 48)
	}, p = 4 * Math.PI / 180;
	for (let e = -J; e <= J + 1e-9; e += p) for (let t = 0; t <= .600000001; t += .05) {
		let n = d(e, t, 48);
		n < f.c && (f = {
			theta: e,
			lambda: t,
			c: n
		});
	}
	f.c = d(f.theta, f.lambda, 96);
	let m = p / 2, h = .025;
	for (let e = 0; e < 14; e++) {
		let e = !1;
		for (let [t, n] of [
			[m, 0],
			[-m, 0],
			[0, h],
			[0, -h]
		]) {
			let r = Math.max(-J, Math.min(J, f.theta + t)), i = Math.max(0, Math.min(Ce, f.lambda + n)), a = d(r, i, 96);
			a < f.c && (f = {
				theta: r,
				lambda: i,
				c: a
			}, e = !0);
		}
		e || (m /= 2, h /= 2);
	}
	return {
		theta: f.theta,
		lambda: f.lambda
	};
}
function je(e, t, n, r, i = 1, a = 1) {
	let o = t.nodesByPath.get(e);
	if (!o) return {
		x: 0,
		y: 0
	};
	let s = [], c = Infinity, l = -Infinity, u = (e) => {
		let t = z(e, n, i, a), o = e.node.label.length > 0, d = B(t.y, r, o), f = t.x - e.width / 2, p = t.x + e.width / 2;
		if (c = Math.min(c, f), l = Math.max(l, p), e.children.length === 0) {
			let n = o ? Math.max(d.labelY, t.y + M(e.node, r)) : t.y;
			if (e.node.isTriangle) {
				let i = H(e, t.y, r, a);
				n = e.node.triangleYield ? i.yieldTextY : i.baseY;
			}
			let i = e.node.isTriangle ? e.width : e.node.label.reduce((e, t) => e + O(t, r), 0);
			s.push({
				left: f,
				right: p,
				textLeft: t.x - i / 2 - 2,
				textRight: t.x + i / 2 + 2,
				bottom: n
			});
		}
		e.children.forEach(u);
	};
	u(o);
	let d = o.children.length > 0 || o.node.isTriangle, f = (c + l) / 2;
	if (!d) return {
		x: f,
		y: s[0].bottom + xe
	};
	let p = (e, t) => ({
		x: f,
		y: t + be + r.fontSize * e
	});
	if (s.length > 1 && s.some((e) => e.textLeft <= f && f <= e.textRight)) {
		let e = [];
		for (let t of [...s].sort((e, t) => e.textLeft - t.textLeft)) {
			let n = e[e.length - 1];
			n && t.textLeft <= n[1] ? n[1] = Math.max(n[1], t.textRight) : e.push([t.textLeft, t.textRight]);
		}
		let t = e.findIndex(([e, t]) => e <= f && f <= t), n = (e) => f < e.textLeft ? e.textLeft - f : f > e.textRight ? f - e.textRight : 0;
		t > 0 && (f = (e[t - 1][1] + e[t][0]) / 2);
		let r = Math.min(...s.map(n)), i = Math.max(...s.filter((e) => n(e) - r < 1).map((e) => e.bottom));
		return p(t > 0 ? U : 1, i);
	}
	let m = (e) => f < e.left ? e.left - f : f > e.right ? f - e.right : 0, h = Math.min(...s.map(m));
	return p(U, Math.max(...s.filter((e) => m(e) === h).map((e) => e.bottom)));
}
var Me = (e, t) => `${e}@${t}`, Ne = (e) => `${e}@mid`;
function Pe(e, t, n, r, i, a = 1, o = 1) {
	let s = (s, c) => {
		let l = je(s, t, n, r, a, o), u = i[Me(e.id, c)];
		return u ? {
			x: l.x + u.dx * a,
			y: l.y + u.dy * o
		} : l;
	};
	return {
		from: s(e.fromPath, "from"),
		to: s(e.toPath, "to")
	};
}
function Fe(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = Math.max(70, Math.abs(r) * .75, Math.abs(n) * .35);
	return {
		x: (e.x + t.x) / 2,
		y: (e.y + t.y) / 2 + i
	};
}
function Ie(e, t) {
	let n = Fe(e, t), r = Math.atan2(t.y - n.y, t.x - n.x) - Math.atan2(n.y - e.y, n.x - e.x);
	for (; r > Math.PI;) r -= 2 * Math.PI;
	for (; r < -Math.PI;) r += 2 * Math.PI;
	return r;
}
function Le(e, t, n) {
	return $(e, t, Ie(e, t), n);
}
var Re = 24;
function ze(e, t) {
	return {
		x: (e.x + t.x) / 2,
		y: Math.max(e.y, t.y) + Re
	};
}
function Be(e, t, n = 1, r = 1) {
	let i = t[Ne(e)];
	if (i) return i;
	let a = t[e];
	return a ? {
		dx: a.dx / 2 / n,
		dy: a.dy / 2 / r
	} : void 0;
}
function Ve(e, t, n, r, i, a, o, s = 1, c = 1) {
	if (t === "square") {
		let o = a ? Ye(n, r, a) : ze(n, r), s = i[e], c = {
			x: o.x + (s?.dx ?? 0),
			y: o.y + (s?.dy ?? 0)
		};
		return {
			shape: t,
			bend: c,
			handle: c,
			handleKey: e
		};
	}
	let l = a ? Xe(n, r, a, o) : Le(n, r, o), u = we(n, r, l), d = Ne(e), f = Be(e, i, s, c);
	if (!f || f.dx === 0 && f.dy === 0) return {
		shape: t,
		curve: l,
		handle: u,
		handleKey: d
	};
	let p = {
		x: u.x + f.dx * s,
		y: u.y + f.dy * c
	};
	return {
		shape: t,
		curve: ke(n, r, p, l),
		handle: p,
		handleKey: d
	};
}
function He(e, n, r, i = 1, a = 1) {
	let o = [], s = [], c = (e, t, n) => ({
		x1: e - t / 2,
		y1: n - r.fontSize * .75,
		x2: e + t / 2,
		y2: n + r.fontSize * .25
	});
	for (let l of e.nodesByPath.values()) {
		let e = z(l, n, i, a), u = l.node.label.length > 0, d = B(e.y, r, u), f = M(l.node, r);
		if (u) {
			let t = l.node.label.reduce((e, t) => e + O(t, r), 0), n = c(e.x, t, d.labelY);
			f > 0 && (n.y2 = Math.max(n.y2, e.y + f)), o.push(n);
		}
		if (l.node.isTriangle) {
			let n = H(l, e.y, r, a), i = {
				x: e.x,
				y: n.apexY
			}, u = {
				x: e.x - l.width / 2,
				y: n.baseY
			}, d = {
				x: e.x + l.width / 2,
				y: n.baseY
			};
			t(l.node, 0, r.branchWidthPt).lineType !== "none" && s.push({
				a: i,
				b: u
			}, {
				a: i,
				b: d
			}, {
				a: u,
				b: d
			}), l.node.triangleYield && o.push(c(e.x, l.width, n.yieldTextY));
		}
	}
	for (let { from: t, to: o } of ye(e, n, r)) {
		let e = z(t, n, i, a);
		s.push({
			a: {
				x: e.x,
				y: V(t, e.y, r)
			},
			b: z(o, n, i, a)
		});
	}
	return {
		boxes: o,
		segments: s,
		minX: 0,
		maxX: e.width * i
	};
}
function Ue(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a === 0 ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a));
	return Math.hypot(e.x - (t.x + o * r), e.y - (t.y + o * i));
}
function We(e, t, n, r, i, a, o = 1, s = 1) {
	let c = {
		minX: 0,
		minY: 0,
		maxX: e.width * o,
		maxY: e.height * s
	};
	if (t.length === 0) return c;
	let l = He(e, r, n, o, s);
	for (let u of t) {
		let { from: t, to: d } = Pe(u, e, r, n, a, o, s), f = R(u.tag, i, n.branchWidthPt).shape, p = Ve(u.id, f, t, d, a, l, e.height * s, o, s);
		for (let e of Ke(t, d, p)) c.minX = Math.min(c.minX, e.x - 6), c.maxX = Math.max(c.maxX, e.x + 6), c.minY = Math.min(c.minY, e.y - 6), c.maxY = Math.max(c.maxY, e.y);
	}
	return c;
}
function Ge(e, t, n) {
	let r = [], i = [
		[e, {
			x: e.x,
			y: n
		}],
		[{
			x: e.x,
			y: n
		}, {
			x: t.x,
			y: n
		}],
		[{
			x: t.x,
			y: n
		}, t]
	];
	for (let [e, t] of i) {
		let n = Math.max(2, Math.ceil(Math.hypot(t.x - e.x, t.y - e.y) / 4));
		for (let i = 0; i <= n; i++) r.push({
			x: e.x + (t.x - e.x) * i / n,
			y: e.y + (t.y - e.y) * i / n
		});
	}
	return r;
}
function Ke(e, t, n) {
	return n.shape === "square" ? Ge(e, t, n.bend.y) : Q(e, t, n.curve);
}
function qe(e, t, n, r) {
	let i = 0;
	for (let a of e) Math.hypot(a.x - t.x, a.y - t.y) < 8 || Math.hypot(a.x - n.x, a.y - n.y) < 8 || (r.boxes.some((e) => a.x > e.x1 - 2 && a.x < e.x2 + 2 && a.y > e.y1 - 2 && a.y < e.y2 + 2) || r.segments.some((e) => a.x > Math.min(e.a.x, e.b.x) - 2 - 1 && a.x < Math.max(e.a.x, e.b.x) + 2 + 1 && a.y > Math.min(e.a.y, e.b.y) - 2 - 1 && a.y < Math.max(e.a.y, e.b.y) + 2 + 1 && Ue(a, e.a, e.b) < 3)) && i++;
	return i;
}
function Je(e, t) {
	return t.minX === void 0 || t.maxX === void 0 ? 0 : Math.max(0, t.minX - Math.min(...e.map((e) => e.x)), Math.max(...e.map((e) => e.x)) - t.maxX);
}
function Ye(e, t, n) {
	let r = ze(e, t), i = r, a = Infinity;
	for (let o of [
		0,
		12,
		24,
		36,
		48,
		64,
		80,
		100,
		130,
		160,
		200
	]) {
		let s = {
			x: r.x,
			y: r.y + o
		}, c = qe(Ge(e, t, s.y), e, t, n);
		c < a && (i = s, a = c);
	}
	return i;
}
function Xe(e, t, n, r) {
	return G(`clear|${K(e)}|${K(t)}|${r}|${Se(n)}`, () => Ze(e, t, n, r));
}
function Ze(e, t, n, r) {
	let i = Ie(e, t), a = $(e, t, i, r), o = Infinity, s = Infinity, c = Math.PI / 180, l = [i];
	for (let e = -340; e <= 340; e += 5) l.push(e * c);
	for (let u of l) {
		let l = $(e, t, u, r), d = Q(e, t, l), f = qe(d, e, t, n), p = Math.abs(u - i) / (10 * c) + Je(d, n) / 24;
		(f < o || f === o && p < s) && (a = l, o = f, s = p);
	}
	return a;
}
function Qe(e, t, n = {}, r = /* @__PURE__ */ new Map(), i = 1, a = 1) {
	let o = {
		...E,
		...n
	};
	if (t.length === 0) return [];
	let s = He(e, {}, o, i, a);
	return t.map((t) => {
		let { from: n, to: c } = Pe(t, e, {}, o, {}, i, a), l = R(t.tag, r, o.branchWidthPt), u = Ve(t.id, l.shape, n, c, {}, s, e.height * a, i, a);
		return {
			connector: t,
			from: n,
			to: c,
			d: u.shape === "square" ? `M ${n.x},${n.y} L ${n.x},${u.bend.y} L ${c.x},${u.bend.y} L ${c.x},${c.y}` : Oe(n, c, u.curve),
			style: l
		};
	});
}
function $e(e, t, n = {}, r = /* @__PURE__ */ new Map(), i = 1, a = 1) {
	return We(e, t, {
		...E,
		...n
	}, {}, r, {}, i, a);
}
var et = "0.3.0";
export { i as ParseError, Qe as arrowDrawings, r as branchLines, t as branchStyleOf, _e as dashArray, E as defaultLayoutOptions, me as detectConnectors, $e as figureBounds, pe as layoutTree, w as parseDocument, se as parseTree, R as resolveLineStyle, et as version };
