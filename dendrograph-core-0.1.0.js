/*! dendrograph-core | MIT License | https://github.com/mugeikug/dendrograph */
var e = class extends Error {
	position;
	constructor(e, t) {
		super(e), this.name = "ParseError", this.position = t;
	}
}, t = /[\s[\]]/;
function n(e) {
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
function r(e) {
	let t = [], r = 0, i = 0, a = (i) => {
		if (i <= r) return;
		let a = e.slice(r, i).replace(/\\\$/g, "$");
		t.push(...n(a));
	};
	for (; i < e.length;) {
		let n = e[i];
		if (n === "\\") {
			i += 2;
			continue;
		}
		if (n === "$") {
			let n = e[i + 1] === "$", o = n ? "$$" : "$", s = i + o.length, c = s, l = -1;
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
				i++;
				continue;
			}
			a(i), t.push({
				text: e.slice(s, l),
				script: "math",
				display: n
			}), i = l + o.length, r = i;
			continue;
		}
		i++;
	}
	return a(e.length), t;
}
function i(e) {
	for (; e.pos < e.input.length && /\s/.test(e.input[e.pos]);) e.pos++;
}
function a(n) {
	let r = n.pos;
	for (; n.pos < n.input.length;) {
		let r = n.input[n.pos];
		if (r === "\\") {
			n.pos += 2;
			continue;
		}
		if (r === "{") {
			let t = n.pos;
			n.pos++;
			let r = 1;
			for (; n.pos < n.input.length && r > 0;) n.input[n.pos] === "{" ? r++ : n.input[n.pos] === "}" && r--, n.pos++;
			if (r > 0) throw new e("\"{\" に対応する \"}\" がありません", t);
			continue;
		}
		if (r === "$") {
			let e = n.pos, t = n.input[n.pos + 1] === "$" ? "$$" : "$";
			n.pos += t.length;
			let r = !1;
			for (; n.pos < n.input.length;) {
				if (n.input[n.pos] === "\\") {
					n.pos += 2;
					continue;
				}
				if (n.input.startsWith(t, n.pos)) {
					n.pos += t.length, r = !0;
					break;
				}
				n.pos++;
			}
			r || (n.pos = e + 1);
			continue;
		}
		if (t.test(r)) break;
		n.pos++;
	}
	return n.input.slice(r, n.pos);
}
function o(e) {
	if (e.length < 2 || e[0] !== "{" || e[e.length - 1] !== "}") return e;
	let t = 0;
	for (let n = 0; n < e.length; n++) if (e[n] === "{") t++;
	else if (e[n] === "}" && (t--, t === 0)) return n === e.length - 1 ? e.slice(1, -1) : e;
	return e;
}
function s(e) {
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
			arrowTag: o(e.slice(n + 1))
		};
	}
	return { rest: e.replace(/\\~/g, "~") };
}
var c = ["△", "▲"];
function l(e, t) {
	let { rest: n, arrowTag: r } = s(e), i = n, a = !1;
	if (t) {
		for (let e of c) if (i.endsWith(e)) {
			a = !0, i = i.slice(0, -e.length);
			break;
		}
		!a && i.endsWith("!") && i.length > 1 && (a = !0, i = i.slice(0, -1));
	}
	return i = o(i), {
		rest: i,
		isTriangle: a,
		arrowTag: r
	};
}
function u(t, n) {
	if (t.input[t.pos] !== "[") throw new e("\"[\" が必要です", t.pos);
	t.pos++;
	let o = /\s/.test(t.input[t.pos] ?? "");
	i(t);
	let { rest: s, isTriangle: c, arrowTag: d } = l(o ? "" : a(t), !0), f = r(s);
	if (i(t), c) {
		let i = 1, a = t.pos;
		for (; t.pos < t.input.length && i > 0;) {
			let e = t.input[t.pos];
			if (e === "[") i++;
			else if (e === "]" && (i--, i === 0)) break;
			t.pos++;
		}
		if (t.input[t.pos] !== "]") throw new e("\"]\" が閉じられていません", t.pos);
		let o = t.input.slice(a, t.pos).trim().replace(/\s+/g, " ");
		return t.pos++, {
			path: n,
			label: f,
			children: [],
			isTriangle: !0,
			triangleYield: o.length > 0 ? r(o) : void 0,
			arrowTag: d
		};
	}
	let p = [];
	for (;;) {
		if (i(t), t.pos >= t.input.length) throw new e("\"]\" が閉じられていません", t.pos);
		if (t.input[t.pos] === "]") {
			t.pos++;
			break;
		}
		if (t.input[t.pos] === "[") p.push(u(t, `${n}-${p.length}`));
		else {
			let i = t.pos, o = a(t);
			if (o.length === 0) throw new e(`予期しない文字です: "${t.input[t.pos]}"`, i);
			let { rest: s, arrowTag: c } = l(o, !1);
			p.push({
				path: `${n}-${p.length}`,
				label: r(s),
				children: [],
				isTriangle: !1,
				arrowTag: c
			});
		}
	}
	return {
		path: n,
		label: f,
		children: p,
		isTriangle: !1,
		arrowTag: d
	};
}
var d = /\\linestyle\s*\[\s*(\w+)\s*,\s*(\w+)\s*,\s*(\w+)\s*,\s*([\d.]+)\s*pt\s*,\s*(\w+)\s*\]\s*\{([^}]*)\}/y, f = ["curve", "square"], p = ["arrow", "none"], m = [
	"solid",
	"dashed",
	"dotted"
];
function h(t, n, r, i) {
	if (!n.includes(t)) throw new e(`\\linestyle の${r}は ${n.join(" / ")} のいずれかである必要があります: "${t}"`, i);
	return t;
}
function g(e) {
	d.lastIndex = e.pos;
	let t = d.exec(e.input);
	if (!t) return null;
	let n = e.pos, [, r, i, a, o, s, c] = t, l = {
		shape: h(r, f, "形状(1番目)", n),
		headTo: h(i, p, "to側マーカー(2番目)", n),
		headFrom: h(a, p, "from側マーカー(3番目)", n),
		widthPt: Number.parseFloat(o),
		lineType: h(s, m, "線種(5番目)", n)
	};
	return e.pos = d.lastIndex, {
		tag: c,
		spec: l
	};
}
function _(t) {
	let n = {
		input: t,
		pos: 0
	};
	if (i(n), n.pos >= n.input.length) throw new e("入力が空です", n.pos);
	let r = u(n, "0");
	for (i(n); g(n);) i(n);
	if (n.pos < n.input.length) throw new e(`余分な文字があります: "${n.input.slice(n.pos, n.pos + 20)}"`, n.pos);
	return r;
}
function v(e) {
	return e.isTriangle || e.children.length === 0;
}
function y(e) {
	return e ? e.map((e) => e.text).join("") : "";
}
var b = {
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
function x(e) {
	return (e ?? []).some((e) => e.script === "math");
}
function S(e, t) {
	return e.script === "math" && t.measureMath ? t.measureMath(e.text, e.display ?? !1, t.fontSize).widthPx : t.measureText(e.text, t.fontSize);
}
function C(e, t) {
	return e.reduce((e, n) => e + S(n, t), 0);
}
function w(e, t) {
	if (e.label.length === 0) return 0;
	let n = x(e.label) ? C(e.label, t) : t.measureText(y(e.label), t.fontSize);
	return Math.max(t.minNodeWidth, n + 12);
}
function T(e, t) {
	let n = e.triangleYield ?? [], r = x(n) ? C(n, t) : t.measureText(y(n), t.fontSize);
	return Math.max(t.minNodeWidth, r + 12);
}
function E(e, t) {
	if (!t.measureMath) return 0;
	let n = 0;
	for (let r of e.label) {
		if (r.script !== "math") continue;
		let e = t.measureMath(r.text, r.display ?? !1, t.fontSize).heightPx;
		e > n && (n = e);
	}
	return n;
}
function D(e) {
	let t = e.labelGap + e.triangleHeight + e.fontSize * 1.3;
	return Math.max(1, Math.ceil(t / e.rowHeight));
}
function O(e, t, n) {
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
function k(e, t) {
	let n = w(e, t);
	if (e.isTriangle) {
		let r = T(e, t), i = {
			node: e,
			localX: 0,
			width: Math.max(n, r),
			children: []
		}, a = [-n / 2], o = [n / 2];
		for (let e = 0; e < D(t); e++) a.push(-r / 2), o.push(r / 2);
		return {
			root: i,
			contours: {
				left: a,
				right: o
			}
		};
	}
	if (v(e)) return {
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
	let r = n, i = e.children.map((e) => k(e, t)), a = {
		left: [],
		right: []
	}, o = [];
	for (let e of i) o.push(O(a, e.contours, t.siblingGap));
	let s = i.map((e, t) => A(e.root, o[t])), c = (s[0].localX + s[s.length - 1].localX) / 2, l = {
		node: e,
		localX: 0,
		width: r,
		children: s.map((e) => A(e, -c))
	}, u = {
		left: [-r / 2],
		right: [r / 2]
	};
	for (let e = 0; e < a.left.length; e++) u.left[e + 1] = a.left[e] - c, u.right[e + 1] = a.right[e] - c;
	return {
		root: l,
		contours: u
	};
}
function A(e, t) {
	return {
		node: e.node,
		localX: e.localX + t,
		width: e.width,
		children: e.children.map((e) => A(e, t))
	};
}
function j(e, t, n, r, i, a) {
	let o = {
		node: e.node,
		x: e.localX + n,
		y: i[t],
		width: e.width,
		depth: t,
		children: e.children.map((e) => j(e, t + 1, n, r, i, a))
	};
	return a.set(e.node.path, o), o;
}
function M(e, t) {
	let n = [], r = 0;
	function i(e, a) {
		a > r && (r = a);
		let o = E(e, t);
		if (o > 0) {
			let e = o + t.labelGap + t.fontSize * .5;
			e > (n[a] ?? 0) && (n[a] = e);
		}
		for (let t of e.children) i(t, a + 1);
	}
	i(e, 0);
	let a = [0];
	for (let e = 1; e <= r; e++) a[e] = a[e - 1] + Math.max(t.rowHeight, n[e - 1] ?? 0);
	return a;
}
function N(e, t = {}) {
	let n = {
		...b,
		...t
	}, { root: r, contours: i } = k(e, n), a = Math.min(...i.left), o = -a, s = M(e, n), c = /* @__PURE__ */ new Map(), l = j(r, 0, o, n, s, c), u = Math.max(...i.right) - a, d = 0;
	for (let e of c.values()) {
		let t = E(e.node, n), r = t > 0 ? e.y + t : e.y + n.fontSize, i = e.node.isTriangle ? r + n.labelGap + n.triangleHeight + n.fontSize * 1.3 : r + n.fontSize * .3;
		i > d && (d = i);
	}
	return {
		root: l,
		width: u,
		height: d,
		nodesByPath: c
	};
}
function P(e) {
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
var F = "0.1.0";
export { e as ParseError, b as defaultLayoutOptions, P as detectConnectors, N as layoutTree, _ as parseTree, F as version };
