/*! dendrograph-core | MIT License | https://github.com/mugeikug/dendrograph */
function e(e, t) {
	let n = [...t.filter((e) => e.tag === void 0), ...t.filter((e) => e.tag !== void 0)], r = (e) => {
		let t = e.isTriangle || e.roof ? 1 : e.children.length, i = Array.from({ length: t }, () => ({}));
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
	if (e.label.length > 0 || e.isTriangle || e.roof || e.children.length < 2) return -1;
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
		if (e.node.roof || e.node.rows) return e.children.forEach((e) => s(e, -1));
		e.children.forEach((i, c) => {
			let { widthPt: l, lineType: u } = t(e.node, c, r);
			if (i.node.shared) return;
			let d = u === "none" ? -1 : o(i, l, u);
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
function i(e, n, r) {
	let i = [], a = (e) => {
		e.children.forEach((o, s) => {
			let c = o.node.shared;
			if (c) {
				let a = n.get(c.path), { widthPt: l, lineType: u } = t(e.node, s, r);
				a && u !== "none" && i.push({
					from: e,
					slot: o,
					to: a,
					widthPt: l,
					lineType: u,
					around: c.path.startsWith(`${e.node.path}-`)
				});
			}
			a(o);
		});
	};
	return a(e), i;
}
function a(e, t) {
	return (t === "double" ? 3 : 1) * e / 2;
}
function o(e, t = 16, n = 1) {
	return (2 * e + .4 * t) * n;
}
function s(e, t) {
	return `${e}\u0001${t}`;
}
var c = {
	shape: "curve",
	headTo: "arrow",
	headFrom: "none",
	lineType: "solid"
}, l = 3 / 4;
function u(e) {
	return e / l;
}
function d(e, t, n, r = !1) {
	let i = p(e, t, n, r);
	return i && `${f(i.dash)} ${f(i.gap)}`;
}
var f = (e) => Math.round(e * 1e3) / 1e3;
function p(e, t, n, r = !1) {
	if (e === "solid" || e === "wavy" || e === "double") return;
	let i = e === "dashed" ? 4 * t : 0, a = 2.5 * t;
	if (n === void 0 || !(n > 0) || !(a > 0)) return {
		dash: i,
		gap: a
	};
	let o = i + a, s = Math.max(r ? 4 : e === "dashed" ? 3 : 4, Math.round((r ? n : n + a) / o)), c = n / (r ? s * o : s * o - a);
	return {
		dash: i * c,
		gap: a * c
	};
}
function m(e, t, n, r = 16) {
	let i = t.get(e), a = u(i?.widthPt ?? n);
	return {
		shape: i?.shape ?? c.shape,
		headTo: i?.headTo ?? c.headTo,
		headFrom: i?.headFrom ?? c.headFrom,
		widthPx: a,
		sizeTo: o(a, r, i?.sizeTo),
		sizeFrom: o(a, r, i?.sizeFrom),
		lineType: i?.lineType ?? c.lineType,
		color: i?.color ?? "000000",
		...i?.label && { label: i.label },
		side: i?.side ?? "below"
	};
}
var h = new Map("aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32".split(" ").map((e) => e.split(":"))), g = (e) => Math.round(Math.max(0, Math.min(255, e))).toString(16).padStart(2, "0");
function _(e) {
	let t = e.trim().toLowerCase(), n = /^(.+?)\s*!\s*(\d+(?:\.\d+)?)$/.exec(t);
	if (n) {
		let e = _(n[1]), t = Number(n[2]);
		if (e === void 0 || t > 100) return;
		let r = (n) => g(255 + (parseInt(e.slice(n, n + 2), 16) - 255) * t / 100);
		return r(0) + r(2) + r(4);
	}
	let r = h.get(t);
	if (r) return r;
	let i = /^#([0-9a-f]{6})$/.exec(t);
	if (i) return i[1];
	if (i = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(t), i) return i[1] + i[1] + i[2] + i[2] + i[3] + i[3];
	if (i = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/.exec(t), i && [
		i[1],
		i[2],
		i[3]
	].every((e) => Number(e) <= 255)) return g(Number(i[1])) + g(Number(i[2])) + g(Number(i[3]));
}
var v = class extends Error {
	position;
	messageEn;
	constructor(e, t, n) {
		super(e), this.name = "ParseError", this.messageEn = t, this.position = n;
	}
};
function y(e) {
	let t = [], n = 0, r = !1, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		if (o === "\\") {
			a++;
			continue;
		}
		o === "\"" ? r = !r : !r && o === "(" ? n++ : !r && o === ")" ? n-- : !r && n === 0 && o === "," && (t.push(e.slice(i, a).trim()), i = a + 1);
	}
	return t.push(e.slice(i).trim()), t;
}
function b(e) {
	let t = e.trim();
	return t.length >= 2 && t.startsWith("\"") && t.endsWith("\"") ? t.slice(1, -1).replace(/\\(["\\])/g, "$1") : t;
}
function x(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = (e, t) => {
		throw new v(`\\${n} の${e}`, `In \\${n}, ${t}`, r);
	};
	for (let n of y(e)) {
		if (n === "") continue;
		let e = /^([A-Za-z]+)\s*=\s*([\s\S]*)$/.exec(n);
		if (e) {
			let n = e[1].toLowerCase(), r = t.find((e) => e.key === n);
			r || a(`"${e[1]}" という項目はありません(使えるもの: ${t.map((e) => e.key).join(", ")})`, `there is no setting "${e[1]}" (use one of ${t.map((e) => e.key).join(", ")})`);
			let o = r.read(e[2]);
			o === void 0 && a(`${r.ja}(${n}=)には ${r.accepts} を書いてください: "${e[2].trim()}"`, `the ${r.en} (${n}=) takes ${r.acceptsEn}: "${e[2].trim()}"`), i.has(n) && a(`${r.ja}(${n}=)が2回書かれています`, `the ${r.en} (${n}=) is given twice`), i.set(n, o);
			continue;
		}
		let r = t.find((e) => !e.namedOnly && !i.has(e.key) && e.read(n) !== void 0);
		if (!r) {
			let e = t.find((e) => !e.namedOnly && e.read(n) !== void 0);
			e && a(`"${n}" を入れる所がありません(${e.ja}は書かれています。2つ目なら ${t.filter((e) => e.read(n) !== void 0).map((e) => `${e.key}=`).join(" / ")} のように名前を付けてください)`, `there is no place left for "${n}" (name it, as in ${t.filter((e) => !e.namedOnly && e.read(n) !== void 0).map((e) => `${e.key}=`).join(" / ")})`);
			let r = t.filter((e) => !e.namedOnly);
			a(`"${n}" は読めません(${r.map((e) => `${e.ja}: ${e.accepts}`).join("、")}。${t.filter((e) => e.namedOnly).map((e) => `${e.ja}は ${e.key}= を付けて書きます`).join("、")})`, `"${n}" is not a value it takes (${r.map((e) => `${e.en}: ${e.acceptsEn}`).join("; ")})`);
		}
		i.set(r.key, r.read(n));
	}
	return i;
}
function S(e, t, n, r) {
	return {
		key: e,
		ja: t,
		en: n,
		read: (e) => {
			let t = e.trim().toLowerCase();
			return r.includes(t) ? t : void 0;
		},
		accepts: r.join(" / "),
		acceptsEn: `one of ${r.join(" / ")}`
	};
}
function C(e, t, n) {
	return {
		key: e,
		ja: t,
		en: n,
		read: (e) => {
			let t = /^(\d+(?:\.\d+)?|\.\d+)\s*%$/.exec(e.trim());
			if (!t) return;
			let n = Number(t[1]) / 100;
			return n > 0 ? n : void 0;
		},
		accepts: "150% のような0より大きい割合",
		acceptsEn: "a percentage above 0, such as 150%",
		namedOnly: !0
	};
}
function w(e, t, n, r = !1) {
	return {
		key: e,
		ja: t,
		en: n,
		read: (e) => {
			let t = /^(\d+(?:\.\d+)?|\.\d+)\s*pt$/i.exec(e.trim());
			if (!t) return;
			let n = Number(t[1]);
			return n > 0 || r && n === 0 ? n : void 0;
		},
		accepts: "2pt のような pt 単位の値",
		acceptsEn: "a length in pt, such as 2pt"
	};
}
function T(e) {
	let t = [], n = (e, r) => {
		e.arrowTag !== void 0 && t.push({
			name: e.arrowTag,
			node: e,
			depth: r
		});
		let i = /* @__PURE__ */ new Map();
		for (let n of [...e.label, ...e.triangleYield ?? []]) {
			if (n.anchor === void 0) continue;
			let a = i.get(n.anchor) ?? 0;
			i.set(n.anchor, a + 1), t.push({
				name: n.anchor,
				node: e,
				depth: r,
				anchor: n.anchor,
				...a > 0 && { occurrence: a }
			});
		}
		e.children.forEach((e) => n(e, r + 1));
	};
	return n(e, 0), t;
}
function E(e) {
	let t = /* @__PURE__ */ new Map();
	T(e).forEach(({ name: e, node: n, depth: r, anchor: i, occurrence: a }, o) => {
		t.set(e, [...t.get(e) ?? [], {
			node: n,
			depth: r,
			order: o,
			...i !== void 0 && { anchor: i },
			...a !== void 0 && { occurrence: a }
		}]);
	});
	let n = [];
	for (let [e, r] of t) {
		if (r.length < 2) continue;
		let t = [...r].sort((e, t) => e.depth === t.depth ? t.order - e.order : t.depth - e.depth);
		for (let r = 0; r < t.length - 1; r++) {
			let i = t[r], a = t[r + 1];
			n.push({
				id: `${ee(i.node.path, i.anchor, i.occurrence)}->${ee(a.node.path, a.anchor, a.occurrence)}`,
				fromPath: i.node.path,
				toPath: a.node.path,
				tag: e,
				...i.anchor !== void 0 && { fromAnchor: i.anchor },
				...a.anchor !== void 0 && { toAnchor: a.anchor },
				...i.occurrence !== void 0 && { fromOccurrence: i.occurrence },
				...a.occurrence !== void 0 && { toOccurrence: a.occurrence }
			});
		}
	}
	for (let t of e.links ?? []) n.push({
		id: `${ee(t.fromPath, t.fromAnchor)}=>${ee(t.toPath, t.toAnchor)}`,
		fromPath: t.fromPath,
		toPath: t.toPath,
		tag: t.key,
		...t.fromAnchor !== void 0 && { fromAnchor: t.fromAnchor },
		...t.toAnchor !== void 0 && { toAnchor: t.toAnchor }
	});
	return n;
}
function ee(e, t, n) {
	return t === void 0 ? e : n ? `${e}\`${t}#${n}` : `${e}\`${t}`;
}
var te = /[\s[\]]/;
function ne(e) {
	let t = [], n = "", r = () => {
		n.length > 0 && t.push({
			text: n,
			script: "normal"
		}), n = "";
	}, i = (e, n) => {
		r();
		let i = e.filter((e) => e.text.length > 0);
		if (i.length === 0) {
			n !== void 0 && t.push({
				text: "",
				script: e[0]?.script ?? "normal",
				anchor: n
			});
			return;
		}
		n !== void 0 && (i[0] = {
			...i[0],
			anchor: n
		}, i.length > 1 && (i[0].anchorSpan = i.length)), t.push(...i);
	}, a = 0;
	for (; a < e.length;) {
		let o = e[a];
		if (o === "_" && e[a + 1] === "_") {
			let t = /^_+/.exec(e.slice(a))[0];
			n += t, a += t.length;
			continue;
		}
		if (o === "_" || o === "^") {
			let t = o === "_" ? "sub" : "sup";
			if (e[a + 1] === "{") {
				let n = D(e, a + 1);
				if (n >= 0) {
					let { anchor: r, end: o } = ue(e, n + 1);
					i(le(e.slice(a + 2, n), t), r), a = o;
					continue;
				}
			} else {
				let n = /^[^\s\x60]+/.exec(e.slice(a + 1));
				if (n) {
					i([{
						text: n[0],
						script: t
					}], void 0), a += 1 + n[0].length;
					continue;
				}
			}
		}
		if (o === "\\" && /^\\(it|bf)\{/.test(e.slice(a, a + 4))) {
			let t = D(e, a + 3);
			if (t >= 0) {
				let { anchor: n, end: r } = ue(e, t + 1);
				i([{
					text: e.slice(a + 4, t),
					script: e[a + 1] === "i" ? "italic" : "bold"
				}], n), a = r;
				continue;
			}
		}
		if (o === "\\" && /^\\textbar(?![A-Za-z])/.test(e.slice(a, a + 9))) {
			n += "|", a += 8;
			continue;
		}
		if (o === "\\") {
			let n = oe(e, a);
			if (n) {
				r(), t.push({
					text: "",
					script: "normal",
					space: n.space
				}), a = n.end;
				continue;
			}
		}
		if (o === "{") {
			let t = D(e, a), { anchor: n, end: r } = t >= 0 ? ue(e, t + 1) : {
				anchor: void 0,
				end: 0
			};
			if (n !== void 0) {
				i(ne(e.slice(a + 1, t)), n), a = r;
				continue;
			}
		}
		if (/\s/.test(o)) {
			n.endsWith(" ") || (n += " "), a++;
			continue;
		}
		n += o, a++;
	}
	return r(), t.map((e) => /[\uE000-\uE00D]/.test(e.text) ? {
		...e,
		text: pe(e.text)
	} : e);
}
var re = {
	",": 3 / 18,
	":": 4 / 18,
	">": 4 / 18,
	";": 5 / 18,
	"!": -3 / 18
}, ie = {
	quad: 1,
	qquad: 2,
	enspace: .5,
	enskip: .5,
	thinspace: 1 / 6,
	negthinspace: -1 / 6
}, ae = {
	pt: 1,
	mm: 72 / 25.4,
	cm: 72 / 2.54,
	in: 72
};
function oe(e, t) {
	let n = e[t + 1];
	if (n === " ") return {
		space: {
			word: !0,
			tex: "\\ "
		},
		end: t + 2
	};
	if (n !== void 0 && re[n] !== void 0) return {
		space: {
			em: re[n],
			tex: `\\${n}`
		},
		end: t + 2
	};
	let r = /^\\([A-Za-z]+)\s*/.exec(e.slice(t, t + 40));
	if (!r) return;
	if (ie[r[1]] !== void 0) return {
		space: {
			em: ie[r[1]],
			tex: `\\${r[1]}`
		},
		end: t + r[0].length
	};
	let i = /^\\hspace\*?\s*\{\s*(-?(?:\d+(?:\.\d*)?|\.\d+))\s*(em|pt|mm|cm|in)\s*\}/.exec(e.slice(t, t + 60));
	if (!i) return;
	let a = Number(i[1]);
	return {
		space: i[2] === "em" ? {
			em: a,
			tex: `\\hspace{${i[1]}em}`
		} : {
			pt: a * ae[i[2]],
			tex: `\\hspace{${i[1]}${i[2]}}`
		},
		end: t + i[0].length
	};
}
function se(e) {
	let t = e.replace(/^\s+/, ""), n = t.length;
	for (; n > 0 && /\s/.test(t[n - 1]);) {
		let e = 0;
		for (let r = n - 2; r >= 0 && t[r] === "\\"; r--) e++;
		if (e % 2 == 1) break;
		n--;
	}
	return t.slice(0, n);
}
function ce(e, t) {
	let n = 0;
	for (let r = t; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === "{") n++;
	else if (e[r] === "}" && --n === 0) return r;
	return -1;
}
function D(e, t) {
	let n = 0;
	for (let r = t; r < e.length; r++) if (e[r] === "{") n++;
	else if (e[r] === "}" && --n === 0) return r;
	return -1;
}
function le(e, t) {
	let n = [], r = 0;
	for (let i = 0; i < e.length; i++) {
		if (e[i] !== "\\" || !/^\\(it|bf)\{/.test(e.slice(i, i + 4))) continue;
		let a = D(e, i + 3);
		if (a < 0) break;
		i > r && n.push({
			text: e.slice(r, i),
			script: t
		}), n.push({
			text: e.slice(i + 4, a),
			script: t,
			style: e[i + 1] === "i" ? "italic" : "bold"
		}), r = a + 1, i = a;
	}
	return (r < e.length || n.length === 0) && n.push({
		text: e.slice(r),
		script: t
	}), n;
}
function ue(e, t) {
	let n = RegExp(`^${me.slice(3, -2)}`).exec(e.slice(t));
	return n ? {
		anchor: he(n[1]),
		end: t + n[0].length
	} : {
		anchor: void 0,
		end: t
	};
}
var de = [
	[
		/\\\\/g,
		"",
		"\\"
	],
	[
		/\\`/g,
		"",
		"`"
	],
	[
		/\\\[/g,
		"",
		"["
	],
	[
		/\\\]/g,
		"",
		"]"
	],
	[
		/\\\{/g,
		"",
		"{"
	],
	[
		/\\\}/g,
		"",
		"}"
	],
	[
		/\\_/g,
		"",
		"_"
	],
	[
		/\\\^/g,
		"",
		"^"
	],
	[
		/\\~/g,
		"",
		"~"
	],
	[
		/\\@/g,
		"",
		"@"
	],
	[
		/\\#/g,
		"",
		"#"
	],
	[
		/\\%/g,
		"",
		"%"
	],
	[
		/\\&/g,
		"",
		"&"
	],
	[
		/\\=/g,
		"",
		"="
	]
];
function fe(e) {
	return de.reduce((e, [t, n]) => e.replace(t, n), e);
}
function pe(e) {
	return de.reduce((e, [, t, n]) => e.split(t).join(n), e);
}
var me = String.raw`(?:\x60(\{[^{}]*\}|[^\s\x60~@$\[\]{}\\_^,]+))?`;
function he(e) {
	if (e !== void 0) return (e.startsWith("{") ? e.slice(1, -1) : e).trim();
}
function O(e, t = !0) {
	let n = t ? se(e) : e, r = [], i = 0, a = 0, o = (e) => {
		if (e <= i) return;
		let t = n.slice(i, e).replace(/\\\$/g, "$");
		r.push(...ne(fe(t)));
	};
	for (; a < n.length;) {
		let e = n[a];
		if (e === "\\") {
			let e = /^\\([rl])lap\s*\{/.exec(n.slice(a, a + 12)), t = e ? ce(n, a + e[0].length - 1) : -1;
			if (e && t >= 0) {
				o(a);
				let s = e[1] === "r" ? "right" : "left";
				r.push(...O(n.slice(a + e[0].length, t), !1).map((e) => ({
					...e,
					lap: e.lap ?? s
				}))), a = t + 1, i = a;
				continue;
			}
			a += 2;
			continue;
		}
		if (e === "$") {
			let e = n[a + 1] === "$", t = e ? "$$" : "$", s = a + t.length, c = s, l = -1;
			for (; c < n.length;) {
				if (n[c] === "\\") {
					c += 2;
					continue;
				}
				if (n.startsWith(t, c)) {
					l = c;
					break;
				}
				c++;
			}
			if (l === -1) {
				a++;
				continue;
			}
			o(a), a = l + t.length;
			let u = RegExp(`^${me.slice(3, -2)}`).exec(n.slice(a)), d = u ? he(u[1]) : void 0;
			r.push({
				text: n.slice(s, l),
				script: "math",
				display: e,
				...d !== void 0 && { anchor: d }
			}), u && (a += u[0].length), i = a;
			continue;
		}
		a++;
	}
	return o(n.length), r;
}
function ge(e) {
	if (!(e.length < 2 || e[0] !== "=")) return ye(e.slice(1));
}
function _e(e, t) {
	if (!t.shared?.length) return;
	let n = /* @__PURE__ */ new Map(), r = (e) => {
		e.arrowTag !== void 0 && !e.shared && !n.has(e.arrowTag) && n.set(e.arrowTag, e), e.children.forEach(r);
	};
	r(e);
	let i = T(e);
	for (let { node: e, pos: n } of t.shared) {
		let t = e.arrowTag;
		if (t !== void 0 && i.filter((e) => e.name === t).length > 1) throw new v(`"=${e.shared.name}~${t}" の "${t}" は \\path の端にしか使えないので、ほかの所には付けられません`, `The name "${t}" on "=${e.shared.name}~${t}" is only for a \\path to end at, so it cannot be used anywhere else`, n);
	}
	for (let { node: e, pos: r } of t.shared) {
		let t = e.shared.name, i = n.get(t);
		if (!i) throw new v(`"~${t}" の付いた節点がありません`, `No node is named "~${t}"`, r);
		let a = e.path.slice(0, e.path.lastIndexOf("-"));
		if (a === i.path || a.startsWith(`${i.path}-`)) throw new v(`"=${t}" は、自分を含む節点を指せません`, `"=${t}" cannot stand for a node it is part of`, r);
		e.shared = {
			name: t,
			path: i.path,
			label: i.label
		};
	}
}
function k(e) {
	for (; e.pos < e.input.length && /\s/.test(e.input[e.pos]);) e.pos++;
}
function ve(e) {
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
			for (; e.pos < e.input.length && n > 0;) {
				if (e.input[e.pos] === "\\") {
					e.pos += 2;
					continue;
				}
				e.input[e.pos] === "{" ? n++ : e.input[e.pos] === "}" && n--, e.pos++;
			}
			if (n > 0) throw new v("\"{\" に対応する \"}\" がありません", "\"{\" has no matching \"}\"", t);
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
		if (te.test(t)) break;
		e.pos++;
	}
	return e.input.slice(t, e.pos);
}
function ye(e) {
	if (e.length < 2 || e[0] !== "{" || e[e.length - 1] !== "}") return e;
	let t = 0;
	for (let n = 0; n < e.length; n++) if (e[n] === "\\") n++;
	else if (e[n] === "{") t++;
	else if (e[n] === "}" && (t--, t === 0)) return n === e.length - 1 ? e.slice(1, -1) : e;
	return e;
}
function be(e) {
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
			arrowTag: ye(e.slice(n + 1))
		};
	}
	return { rest: e.replace(/\\~/g, "~") };
}
function xe(e) {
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
	return t.push(e.slice(n)), t.map(ye).join(" ");
}
var Se = ["△", "▲"];
function Ce(e, t) {
	let { rest: n, arrowTag: r } = be(e), i = n, a = !1;
	if (t) {
		for (let e of Se) if (i.endsWith(e)) {
			a = !0, i = i.slice(0, -e.length);
			break;
		}
		!a && i.endsWith("!") && (a = !0, i = i.slice(0, -1));
	}
	return i = ye(i), {
		rest: i,
		isTriangle: a,
		arrowTag: r
	};
}
function we(e) {
	let t = /^@(?:\{([^{}]*)\}|([^\s[\]{}\\@]+))/.exec(e.input.slice(e.pos, e.pos + 200));
	if (!t) {
		if (e.input[e.pos] !== "@") return;
		throw new v("\"]@\" の後に名前(番号など)が必要です", "A name (such as a number) is needed after \"]@\"", e.pos);
	}
	return e.pos += t[0].length, (t[1] ?? t[2]).trim();
}
function Te(e) {
	let t = {
		input: e.input,
		pos: e.pos
	};
	for (;;) {
		k(t);
		let e = t.input[t.pos];
		if (e === void 0 || e === "]") return !1;
		if (e === "[") return !0;
		if (ve(t).length === 0) return !1;
	}
}
function Ee(e, t, n, r) {
	let i = [], a = [], o = (e, n) => ({
		path: `${t}-${i.length}`,
		label: e,
		children: [],
		isTriangle: !1,
		...n !== void 0 && { arrowTag: n }
	}), s = () => {
		a.length > 0 && i.push(o(O(xe(a.join(" "))))), a = [];
	};
	for (;;) {
		if (k(e), e.pos >= e.input.length) throw new v("\"]\" が閉じられていません", "A closing \"]\" is missing", e.pos);
		if (e.input[e.pos] === "]") {
			e.pos++;
			break;
		}
		if (e.input[e.pos] === "[") {
			s(), i.push(De(e, `${t}-${i.length}`));
			continue;
		}
		let n = ve(e), { rest: r, arrowTag: c } = Ce(n, !1);
		if (c === void 0) {
			a.push(n);
			continue;
		}
		s(), i.push(o(O(r), c));
	}
	s();
	let c = we(e);
	return {
		path: t,
		label: n,
		children: i,
		isTriangle: !1,
		roof: !0,
		arrowTag: r,
		...c !== void 0 && { branchTag: c }
	};
}
function De(e, t) {
	if (e.input[e.pos] !== "[") throw new v("\"[\" が必要です", "\"[\" expected", e.pos);
	e.pos++;
	let n = /\s/.test(e.input[e.pos] ?? "");
	k(e);
	let { rest: r, isTriangle: i, arrowTag: a } = Ce(n ? "" : ve(e), !0), o = O(r);
	if (k(e), i) {
		let n = e.pos;
		if (Te(e)) return Ee(e, t, o, a);
		let r = 1;
		for (; e.pos < e.input.length && r > 0;) {
			let t = e.input[e.pos];
			if (t === "\\") e.pos++;
			else if (t === "[") r++;
			else if (t === "]" && (r--, r === 0)) break;
			e.pos++;
		}
		if (e.input[e.pos] !== "]") throw new v("\"]\" が閉じられていません", "A closing \"]\" is missing", e.pos);
		let i = xe(e.input.slice(n, e.pos).trim().replace(/\s+/g, " "));
		e.pos++;
		let s = we(e);
		return {
			path: t,
			label: o,
			children: [],
			isTriangle: !0,
			triangleYield: i.length > 0 ? O(i) : void 0,
			arrowTag: a,
			...s !== void 0 && { branchTag: s }
		};
	}
	let s = [];
	for (;;) {
		if (k(e), e.pos >= e.input.length) throw new v("\"]\" が閉じられていません", "A closing \"]\" is missing", e.pos);
		if (e.input[e.pos] === "]") {
			e.pos++;
			break;
		}
		if (e.input[e.pos] === "[") s.push(De(e, `${t}-${s.length}`));
		else {
			let n = e.pos, r = ve(e);
			if (r.length === 0) throw new v(`予期しない文字です: "${e.input[e.pos]}"`, `Unexpected character: "${e.input[e.pos]}"`, n);
			let { rest: i, arrowTag: a } = be(r), o = ge(i);
			if (o !== void 0) {
				let r = {
					path: `${t}-${s.length}`,
					label: [],
					children: [],
					isTriangle: !1,
					shared: {
						name: o,
						path: "",
						label: []
					},
					...a !== void 0 && { arrowTag: a }
				};
				(e.shared ??= []).push({
					node: r,
					pos: n
				}), s.push(r);
				continue;
			}
			let { rest: c, arrowTag: l } = Ce(r, !1);
			s.push({
				path: `${t}-${s.length}`,
				label: O(c),
				children: [],
				isTriangle: !1,
				arrowTag: l
			});
		}
	}
	let c = we(e);
	return {
		path: t,
		label: o,
		children: s,
		isTriangle: !1,
		arrowTag: a,
		...c !== void 0 && { branchTag: c }
	};
}
var Oe = [
	"curve",
	"square",
	"rounded"
], A = [
	"arrow",
	"wedge",
	"none",
	"circle",
	"square",
	"diamond"
], ke = [
	"solid",
	"dashed",
	"dotted",
	"double"
], Ae = [...ke, "wavy"], je = [
	"above",
	"below",
	"left",
	"right"
], Me = [{
	key: "label",
	ja: "ラベル",
	en: "label",
	read: (e) => {
		let t = b(e);
		return t.length > 0 ? O(t) : void 0;
	},
	accepts: "\"Agree\" のような文字列",
	acceptsEn: "a text such as \"Agree\"",
	namedOnly: !0
}, {
	...S("labelpos", "ラベルの位置", "label position", [
		"above",
		"below",
		"on"
	]),
	namedOnly: !0
}], Ne = [C("tosize", "to側の印の大きさ", "to-end marker size"), C("fromsize", "from側の印の大きさ", "from-end marker size")], j = {
	key: "color",
	ja: "色",
	en: "color",
	read: _,
	accepts: "gray や #808080 などの色",
	acceptsEn: "a color such as gray or #808080"
}, Pe = [
	S("shape", "形状", "shape", Oe),
	S("to", "to側の印", "to-end marker", A),
	S("from", "from側の印", "from-end marker", A),
	w("width", "太さ", "width"),
	S("type", "線種", "line type", ke),
	j,
	S("side", "線の通る側", "side", ["above", "below"]),
	...Me,
	...Ne
], Fe = [
	S("to", "終点の印", "end marker", A),
	S("from", "始点の印", "start marker", A),
	w("width", "太さ", "width"),
	S("type", "線種", "line type", Ae),
	j,
	w("offset", "枝からの距離", "distance from the branches", !0),
	S("side", "側", "side", je),
	...Me,
	...Ne
], Ie = [
	S("shape", "形状", "shape", [
		"square",
		"rounded",
		"hull",
		"ellipse"
	]),
	w("width", "枠線の太さ", "outline width"),
	S("type", "枠線の線種", "outline type", [...ke, "none"]),
	{
		...j,
		ja: "枠線の色",
		en: "outline color"
	},
	w("padding", "余白", "padding", !0),
	{
		...j,
		key: "fill",
		ja: "塗りの色",
		en: "fill color",
		read: (e) => e.trim().toLowerCase() === "none" ? "none" : _(e),
		accepts: "gray や #808080 などの色、または none",
		acceptsEn: "a color such as gray or #808080, or none"
	}
], Le = /\\(linestyle|path|domain)(?![A-Za-z])/y;
function Re(e) {
	Le.lastIndex = e.pos;
	let t = Le.exec(e.input);
	if (!t) return null;
	let n = t[1], r = e.pos;
	e.pos = Le.lastIndex, k(e);
	let i = "";
	if (e.input[e.pos] === "[") {
		let t = !1, r = e.pos + 1;
		for (; r < e.input.length; r++) {
			let n = e.input[r];
			if (n === "\\") r++;
			else if (n === "\"") t = !t;
			else if (n === "]" && !t) break;
		}
		if (r >= e.input.length) throw new v(`\\${n} の "[" に対応する "]" がありません`, `The "[" of \\${n} has no matching "]"`, e.pos);
		i = e.input.slice(e.pos + 1, r), e.pos = r + 1;
	}
	let a = [];
	for (;;) {
		let t = e.pos;
		k(e);
		let n = /\{([^{}]*)\}/y;
		n.lastIndex = e.pos;
		let r = n.exec(e.input);
		if (!r || a.length === 2) {
			e.pos = t;
			break;
		}
		a.push(r[1].trim()), e.pos = n.lastIndex;
	}
	if (n === "domain") {
		if (a.length !== 1) throw new v("\\domain の後には、囲む節点の名前を {名前} の形で1つ書いてください", "\\domain needs the name of one node, as {name}", r);
	} else if (a.length === 0 || n === "path" && a.length !== 2) throw new v(`\\${n} の後には、線を引く節点の名前を ${n === "path" ? "{名前}{名前}" : "{名前} か {名前}{名前}"} の形で書いてください`, `\\${n} needs the names of the nodes it joins, as ${n === "path" ? "{name}{name}" : "{name} or {name}{name}"}`, r);
	return {
		command: n,
		args: i,
		names: a,
		position: r
	};
}
function ze(e, t, n, r = !1) {
	let i = /* @__PURE__ */ new Map();
	for (let { name: t, node: n, anchor: r } of T(e)) i.set(t, [...i.get(t) ?? [], {
		path: n.path,
		anchor: r,
		...n.shared && { slot: !0 }
	}]);
	let a = (e, t) => {
		let n = i.get(t) ?? [];
		if (n[0]?.slot && e.command !== "path") throw new v(`"=…~${t}" の名前は \\path の端にしか使えません(\\${e.command} では指せません)`, `A name on "=…~${t}" is only for a \\path to end at (\\${e.command} cannot use it)`, e.position);
		if (n.length === 0) throw new v(`\\${e.command} の "${t}" という名前(~${t} か \`${t})がどこにもありません`, `\\${e.command}: the name "${t}" (~${t} or \`${t}) is nowhere in the tree`, e.position);
		if (n.length > 1) throw new v(`"${t}" は${n.length}か所にあるので、\\${e.command} の{ }では指せません。指したい所には、ほかで使っていない名前を付けてください`, `"${t}" is in ${n.length} places, so \\${e.command} cannot tell which one it means. Give the place a name used nowhere else`, e.position);
		return n[0];
	};
	for (let i of t) {
		let t = i.command === "path" ? Fe : i.command === "domain" ? Ie : Pe, o = x(i.args, t, i.command, i.position);
		if (i.command === "domain") {
			let t = o.get("type"), n = (o.has("width") || o.has("color") || t !== void 0) && t !== "none", r = o.get("fill"), s = {
				path: a(i, i.names[0]).path,
				shape: o.get("shape") ?? "square",
				paddingPt: o.get("padding") ?? Ve
			};
			(r === void 0 ? !n : r !== "none") && (s.fill = r ?? He), n && (s.line = {
				widthPt: o.get("width") ?? 1,
				lineType: t ?? "solid",
				color: o.get("color") ?? "000000"
			}), e.domains = [...e.domains ?? [], s];
			continue;
		}
		if (i.command === "linestyle") {
			let t = {};
			o.has("shape") && (t.shape = o.get("shape")), o.has("to") && (t.headTo = o.get("to")), o.has("from") && (t.headFrom = o.get("from")), o.has("width") && (t.widthPt = o.get("width")), o.has("type") && (t.lineType = o.get("type")), o.has("color") && (t.color = o.get("color")), o.has("side") && (t.side = o.get("side")), o.has("tosize") && (t.sizeTo = o.get("tosize")), o.has("fromsize") && (t.sizeFrom = o.get("fromsize"));
			let c = Be(o, i, r ? t.side ?? "below" : "above");
			if (c && (t.label = c), i.names.length === 1) {
				n.set(i.names[0], t);
				continue;
			}
			let [l, u] = i.names, d = a(i, u), f = a(i, l);
			if (d.path === f.path && d.anchor === f.anchor) throw new v("\\linestyle の2つの名前が同じ所を指しています", "The two names in \\linestyle are the same place", i.position);
			let p = s(u, l);
			n.set(p, t);
			let m = {
				fromPath: d.path,
				toPath: f.path,
				key: p,
				...d.anchor !== void 0 && { fromAnchor: d.anchor },
				...f.anchor !== void 0 && { toAnchor: f.anchor }
			};
			e.links = [...(e.links ?? []).filter((e) => e.key !== p), m];
			continue;
		}
		let c = a(i, i.names[1]).path, l = a(i, i.names[0]).path, u = (e, t) => t.startsWith(`${e}-`);
		if (!u(c, l) && !u(l, c)) throw new v(`\\path の2つの節点は、一方がもう一方の下(枝をたどって行ける所)にある必要があります: {${i.names[0]}}{${i.names[1]}}`, `The two nodes of \\path must be one below the other, joined by branches: {${i.names[0]}}{${i.names[1]}}`, i.position);
		let d = {
			fromPath: c,
			toPath: l,
			offsetPt: o.get("offset") ?? Ue,
			side: o.get("side") ?? "above",
			headFrom: o.get("from") ?? "none",
			headTo: o.get("to") ?? "arrow",
			lineType: o.get("type") ?? "solid",
			color: o.get("color") ?? "000000"
		};
		o.has("width") && (d.widthPt = o.get("width")), o.has("tosize") && (d.sizeTo = o.get("tosize")), o.has("fromsize") && (d.sizeFrom = o.get("fromsize"));
		let f = Be(o, i);
		f && (d.label = f), e.paths = [...e.paths ?? [], d];
	}
}
function Be(e, t, n = "above") {
	let r = e.get("label"), i = e.get("labelpos") ?? n;
	if (!r) {
		if (e.has("labelpos")) throw new v(`\\${t.command} の labelpos= は label= と一緒に書いてください`, `In \\${t.command}, labelpos= needs a label=`, t.position);
		return;
	}
	return {
		segments: r,
		position: i
	};
}
var Ve = 3, He = "e6e6e6", Ue = 4, We = /\\treesize\s*\[([^[\]]*)\]/y, Ge = /\\branchstyle((?:\s*\[[^[\]]*\])+)(?:\s*\{([^{}]*)\})?/y, Ke = /^(\d+(?:\.\d+)?|\.\d+)\s*%$/, qe = /^(\d+(?:\.\d+)?|\.\d+)\s*pt$/, Je = [...ke, "none"];
function Ye(e) {
	We.lastIndex = e.pos;
	let t = We.exec(e.input);
	if (!t) return null;
	let n = t[1].split(",").map((e) => e.trim()).map((t) => {
		if (t === "") return;
		let n = Number(Ke.exec(t)?.[1]) / 100;
		if (n > 0) return n;
		throw new v(`\\treesize には 80% のように0より大きい割合を書いてください: "${t}"`, `\\treesize takes percentages above 0, such as 80%: "${t}"`, e.pos);
	});
	if (n.length > 2) throw new v("\\treesize に書けるのは [縦, 横] の2つまでです", "\\treesize takes at most two values: [height, width]", e.pos);
	e.pos = We.lastIndex;
	let r = {};
	return n[0] !== void 0 && (r.height = n[0]), n[1] !== void 0 && (r.width = n[1]), r;
}
var Xe = /\\gap\s*\[([^[\]]*)\]/y;
function Ze(e) {
	Xe.lastIndex = e.pos;
	let t = Xe.exec(e.input);
	if (!t) return null;
	let n = t[1].split(",").map((e) => e.trim());
	if (n.length > 2) throw new v("\\gap に書けるのは [縦, 横] の2つまでです", "\\gap takes at most two values: [rows, trees]", e.pos);
	let r = n.map((t) => {
		if (t === "") return;
		let n = Ke.exec(t);
		if (n) return Number(n[1]) / 100;
		throw new v(`\\gap には 50% のように0以上の割合を書いてください: "${t}"`, `\\gap takes percentages of 0 or more, such as 50%: "${t}"`, e.pos);
	});
	e.pos = Xe.lastIndex;
	let i = {};
	return r[0] !== void 0 && (i.rows = r[0]), r[1] !== void 0 && (i.trees = r[1]), i;
}
function Qe(e, t) {
	let n = {};
	for (let r of e.split(",").map((e) => e.trim())) {
		if (r === "") continue;
		let e = Number(qe.exec(r)?.[1]);
		if (e > 0 && n.widthPt === void 0) n.widthPt = e;
		else if (Je.includes(r) && n.lineType === void 0) n.lineType = r;
		else throw new v(`\\branchstyle の [ ] には、太さ(2pt など)と線種(${Je.join(" / ")})を1つずつ書けます: "${r}"`, `Each [ ] in \\branchstyle takes one width (such as 2pt) and one line type (${Je.join(" / ")}): "${r}"`, t);
	}
	return n;
}
function $e(e) {
	Ge.lastIndex = e.pos;
	let t = Ge.exec(e.input);
	if (!t) return null;
	let n = [...t[1].matchAll(/\[([^[\]]*)\]/g)].map((t) => Qe(t[1], e.pos));
	return e.pos = Ge.lastIndex, t[2] === void 0 ? { specs: n } : {
		specs: n,
		tag: t[2].trim()
	};
}
var et = /\\fontstyle(?![A-Za-z])\s*\[/y;
function tt(e, t, n) {
	return {
		key: e,
		ja: t,
		en: n,
		read: (e) => {
			let t = e.trim();
			if (/^(serif|sans)$/i.test(t)) return t.toLowerCase();
			if (t.length < 2 || !t.startsWith("\"") || !t.endsWith("\"")) return;
			let n = b(t).trim();
			return n.length > 0 ? n : void 0;
		},
		accepts: "\"STIX Two Text\" のように \" \" で囲んだフォント名、または serif / sans",
		acceptsEn: "a font name in quotes, such as \"STIX Two Text\", or serif / sans"
	};
}
var nt = [
	tt("face", "フォント", "font"),
	tt("cjkface", "和文フォント", "CJK font"),
	w("size", "文字の大きさ", "size"),
	{
		...j,
		ja: "文字の色",
		en: "text color"
	}
];
function rt(e) {
	if (et.lastIndex = e.pos, !et.exec(e.input)) return null;
	let t = e.pos, n = !1, r = et.lastIndex;
	for (; r < e.input.length; r++) {
		let t = e.input[r];
		if (t === "\\") r++;
		else if (t === "\"") n = !n;
		else if (t === "]" && !n) break;
	}
	if (r >= e.input.length) throw new v("\\fontstyle の \"[\" に対応する \"]\" がありません", "The \"[\" of \\fontstyle has no matching \"]\"", t);
	let i = x(e.input.slice(et.lastIndex, r), nt, "fontstyle", t);
	e.pos = r + 1;
	let a = {};
	return i.has("face") && (a.face = i.get("face")), i.has("cjkface") && (a.cjkFace = i.get("cjkface")), i.has("size") && (a.sizePt = i.get("size")), i.has("color") && (a.color = i.get("color")), a;
}
var M = /\\newline(?![A-Za-z])/y;
function it(e) {
	return M.lastIndex = e.pos, M.test(e.input) ? (e.pos = M.lastIndex, !0) : !1;
}
function at(e) {
	let t = [De(e, "0")], n = [0], r = !1;
	for (;;) {
		k(e);
		let i = e.pos;
		if (it(e)) {
			if (r = !0, k(e), e.input[e.pos] !== "[") throw new v("\\newline の後には木を書いてください", "A tree must follow \\newline", i);
			continue;
		}
		if (e.input[e.pos] !== "[") break;
		t.push(De(e, `0-${t.length}`)), n.push(n[n.length - 1] + +!!r), r = !1;
	}
	if (t.length === 1) return t[0];
	let i = (e) => {
		e.path = `0-0${e.path.slice(1)}`, e.children.forEach(i);
	};
	return i(t[0]), {
		path: "0",
		label: [],
		children: t,
		isTriangle: !1,
		rows: n
	};
}
var ot = /\\(linestyle|fontstyle|path|domain|branchstyle|treesize|gap|replacebraces)(?![A-Za-z])/g, st = /\\replacebraces(?![A-Za-z])/g;
function ct(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		if (e[n] === "\\") {
			n++;
			continue;
		}
		if (e[n] !== "$") continue;
		let r = e[n + 1] === "$" ? "$$" : "$", i = n + r.length;
		for (; i < e.length && !(e.startsWith(r, i) && e[i - 1] !== "\\");) i++;
		t.push([n, Math.min(e.length, i + r.length)]), n = i + r.length - 1;
	}
	return t;
}
function lt(e) {
	let t = [...e.matchAll(st)].map((e) => e.index), n = ct(e), r = (e) => n.some(([t, n]) => e >= t && e < n), i = t.filter((e) => !r(e));
	if (i.length === 0) return e;
	let a = [...e.matchAll(ot)].map((e) => e.index).find((e) => !r(e)) ?? e.length, o = "", s = 0, c = 0;
	for (let t = 0; t < a; t++) {
		let n = e[t];
		if (r(t)) {
			o += n;
			continue;
		}
		if (n === "\\") {
			o += e.slice(t, t + 2), t++;
			continue;
		}
		if (n === "{") o += "";
		else if (n === "}") o += "";
		else if (n === "|") {
			let e = s === 0 || /(?:(?<!\\)[_^\x60]|\\(?:it|bf|rlap|llap|hspace\*?))\s*$/.test(o);
			e ? (s === 0 && (c = t), s++) : s--, o += e ? "{" : "}";
		} else o += n;
	}
	if (s > 0) throw new v("\"|\" で開いた括弧が閉じられていません", "A group opened with \"|\" is not closed", c);
	let l = e.slice(a);
	for (let e of i) l = l.slice(0, e - a) + " ".repeat(14) + l.slice(e - a + 14);
	return o + l;
}
function ut(t) {
	let n = {
		input: lt(t),
		pos: 0
	};
	if (k(n), n.pos >= n.input.length) throw new v("入力が空です", "The input is empty", n.pos);
	let r = at(n);
	_e(r, n);
	let i = /* @__PURE__ */ new Map(), a = [], o = {}, s = {}, c = [];
	for (;;) {
		k(n);
		let e = Re(n);
		if (e) {
			c.push(e);
			continue;
		}
		let t = Ye(n);
		if (t) {
			Object.assign(o, t);
			continue;
		}
		let i = Ze(n);
		if (i) {
			r.gap = {
				...r.gap,
				...i
			};
			continue;
		}
		let l = rt(n);
		if (l) {
			Object.assign(s, l);
			continue;
		}
		let u = $e(n);
		if (!u) break;
		a.push(u);
	}
	if (n.pos < n.input.length) {
		let e = n.input.slice(n.pos, n.pos + 20);
		throw new v(`余分な文字があります: "${e}"`, `Unexpected text after the tree: "${e}"`, n.pos);
	}
	return e(r, a), ze(r, c, i), {
		tree: r,
		lineStyles: i,
		treeSize: o,
		fontStyle: s,
		branchWidthPt: a.filter((e) => e.tag === void 0 && e.specs.length === 1 && e.specs[0].widthPt !== void 0).at(-1)?.specs[0].widthPt
	};
}
var dt = /\\(linestyle|fontstyle|path|domain|branchstyle|treesize|gap|replacebraces)(?![A-Za-z])/y;
function ft(e) {
	let t = 0, n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i === "\\") {
			if (dt.lastIndex = r, t === 0 && !n && dt.test(e)) return r;
			r++;
		} else i === "$" ? n = !n : !n && i === "{" ? t++ : !n && i === "}" && t--;
	}
	return e.length;
}
function pt(e) {
	let t = lt(e), n = ft(t), r = t.slice(0, n);
	if (r.trim() === "") throw new v(n < t.length ? "指定の前に文がありません" : "入力が空です", n < t.length ? "There is no sentence before the directives" : "The input is empty", n);
	let i = mt(r);
	if (i.length > 1 && i.some((e) => e.text.trim() === "")) throw new v("\\newline の前後には文を書いてください", "There must be words before and after \\newline", i.find((e) => e.text.trim() === "").start);
	let a = (e, t) => ({
		path: t,
		label: O(e.replace(/\s+/g, " ")),
		children: [],
		isTriangle: !1,
		sentence: !0
	}), o = i.length === 1 ? a(r, "0") : {
		path: "0",
		label: [],
		children: i.map((e, t) => a(e.text.trim(), `0-${t}`)),
		isTriangle: !1,
		sentence: !0,
		rows: i.map((e, t) => t)
	}, s = {
		input: t,
		pos: n
	}, c = /* @__PURE__ */ new Map(), l = {}, u = [];
	for (;;) {
		k(s);
		let e = s.pos, n = Re(s);
		if (n) {
			if (n.command !== "linestyle") throw new v(`\\${n.command} は文では使えません`, `\\${n.command} cannot be used in a sentence`, e);
			u.push(n);
			continue;
		}
		let r = rt(s);
		if (r) {
			Object.assign(l, r);
			continue;
		}
		let i = Ze(s);
		if (i) {
			o.gap = {
				...o.gap,
				...i
			};
			continue;
		}
		dt.lastIndex = s.pos;
		let a = dt.exec(t);
		if (a) throw new v(`\\${a[1]} は文では使えません`, `\\${a[1]} cannot be used in a sentence`, s.pos);
		break;
	}
	if (s.pos < s.input.length) {
		let e = s.input.slice(s.pos, s.pos + 20);
		throw new v(`余分な文字があります: "${e}"`, `Unexpected text after the directives: "${e}"`, s.pos);
	}
	if (ze(o, u, c, !0), o.rows) {
		let e = (e) => e.split("-")[1], t = /* @__PURE__ */ new Map();
		for (let { name: n, node: r } of T(o)) {
			let i = t.get(n);
			if (i !== void 0 && i !== e(r.path)) throw new v(`"${n}" が別々の行にあります。線は同じ行の中でしか引けません`, `"${n}" is on two different lines: a line can only join parts of the same line`, 0);
			t.set(n, e(r.path));
		}
		for (let t of o.links ?? []) if (e(t.fromPath) !== e(t.toPath)) throw new v("\\linestyle の2つの名前が別々の行にあります。線は同じ行の中でしか引けません", "The two names in \\linestyle are on different lines: a line can only join parts of the same line", n);
	}
	return {
		tree: o,
		lineStyles: c,
		treeSize: {},
		fontStyle: l
	};
}
function mt(e) {
	let t = [], n = 0, r = !1, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "\\" ? (M.lastIndex = a, n === 0 && !r && M.test(e) ? (t.push({
			text: e.slice(i, a),
			start: i
		}), i = M.lastIndex, a = i - 1) : a++) : o === "$" ? r = !r : !r && o === "{" ? n++ : !r && o === "}" && n--;
	}
	return t.push({
		text: e.slice(i),
		start: i
	}), t;
}
function ht(e) {
	return ut(e).tree;
}
var gt = 512, N = class {
	left = [];
	right = [];
	lo = Infinity;
	hi = -Infinity;
	cover(e, t, n) {
		let r = e + gt;
		if (r < 0) return;
		r < this.lo && (this.lo = r), r > this.hi && (this.hi = r);
		let i = this.left[r];
		(i === void 0 || t < i) && (this.left[r] = t);
		let a = this.right[r];
		(a === void 0 || n > a) && (this.right[r] = n);
	}
	box(e, t, n, r) {
		for (let i = Math.floor(t); i <= Math.floor(r - 1e-9); i++) this.cover(i, e, n);
		return r <= t && this.cover(Math.floor(t), e, n), this;
	}
	segment(e, t, n = 0) {
		let [r, i] = e.y <= t.y ? [e, t] : [t, e], a = r.y - n, o = i.y + n;
		for (let e = Math.floor(a); e <= Math.floor(o - 1e-9) || e === Math.floor(a); e++) {
			let t = Math.max(e - n, r.y), a = Math.min(e + 1 + n, i.y), o = (e) => i.y === r.y ? r.x : r.x + (i.x - r.x) * (e - r.y) / (i.y - r.y), s = t <= a ? [o(t), o(a)] : [o(Math.min(Math.max(e, r.y), i.y))];
			i.y === r.y && s.push(i.x), this.cover(e, Math.min(...s) - n, Math.max(...s) + n);
		}
		return this;
	}
	polygon(e) {
		return e.forEach((t, n) => this.segment(t, e[(n + 1) % e.length])), this;
	}
	ellipse(e, t, n, r) {
		let i = (e + n) / 2, a = (t + r) / 2, o = (n - e) / 2, s = (r - t) / 2;
		for (let e = Math.floor(t); e <= Math.floor(r - 1e-9); e++) {
			let t = Math.min(Math.max(a, e), e + 1), n = s > 0 ? 1 - ((t - a) / s) ** 2 : 1, r = o * Math.sqrt(Math.max(0, n));
			this.cover(e, i - r, i + r);
		}
		return this;
	}
	add(e, t = 0) {
		for (let n = e.lo; n <= e.hi; n++) {
			let r = e.left[n];
			r !== void 0 && this.cover(n - gt, r + t, e.right[n] + t);
		}
		return this;
	}
	extent() {
		let e = Infinity, t = -Infinity;
		for (let n = this.lo; n <= this.hi; n++) {
			let r = this.left[n];
			r !== void 0 && (e = Math.min(e, r), t = Math.max(t, this.right[n]));
		}
		return e <= t ? {
			min: e,
			max: t
		} : null;
	}
};
function P(e, t, n, r = 1) {
	let i = -Infinity, a = Math.max(t.lo, e.lo - r), o = Math.min(t.hi, e.hi + r);
	for (let s = a; s <= o; s++) {
		let a = t.left[s];
		if (a !== void 0) for (let t = s - r; t <= s + r; t++) {
			let r = e.right[t];
			r !== void 0 && r + n - a > i && (i = r + n - a);
		}
	}
	return i;
}
function _t(e, t) {
	let n = Math.min(e.x, ...t.map((e) => e.x)), r = Math.max(e.x, ...t.map((e) => e.x)), i = Math.max(e.y, ...t.map((e) => e.y)), a = (n) => {
		let r = i;
		for (let i of t) {
			let t = (i.x - e.x) / (n - e.x);
			t > 0 && (r = Math.min(r, e.y + (i.y - e.y) / t));
		}
		return Math.max(e.y, r);
	}, o = Math.min(r > e.x ? a(r) : i, n < e.x ? a(n) : i), s = [e];
	return r > e.x && s.push({
		x: r,
		y: o
	}), s.push({
		x: r,
		y: i
	}, {
		x: n,
		y: i
	}), n < e.x && s.push({
		x: n,
		y: o
	}), s;
}
function vt(e) {
	return e.isTriangle || e.children.length === 0;
}
function yt(e) {
	return e ? e.map((e) => e.text).join("") : "";
}
var bt = "\"Times New Roman\", \"Yu Mincho\", \"YuMincho\", \"Hiragino Mincho ProN\", serif", F = {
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
function xt(e) {
	return (e ?? []).some((e) => e.script === "math");
}
function St(e, t) {
	return e.space ? Ct(e.space, t) : e.script === "math" && t.measureMath ? t.measureMath(e.text, e.display ?? !1, t.fontSize).widthPx : t.measureText(e.text, t.fontSize, t.font?.css);
}
function Ct(e, t) {
	return e.word ? t.measureText(" ", t.fontSize, t.font?.css) : e.pt === void 0 ? (e.em ?? 0) * t.fontSize : u(e.pt);
}
function wt(e) {
	return (e ?? []).some((e) => e.space !== void 0 || e.lap !== void 0);
}
function I(e, t, n) {
	let r = e.map((e) => n && (e.script === "sub" || e.script === "sup") ? t.measureText(e.text, t.fontSize * .68, t.font?.css) : St(e, t)), i = [], a = 0;
	for (let t = 0; t < e.length;) {
		let n = e[t].lap;
		if (n === void 0) {
			i.push(a), a += r[t++];
			continue;
		}
		let o = t;
		for (; o < e.length && e[o].lap === n;) o++;
		let s = r.slice(t, o).reduce((e, t) => e + t, 0), c = n === "right" ? a : a - s;
		for (; t < o; t++) i.push(c), c += r[t];
	}
	let o = a / 2;
	for (let e = 0; e < i.length; e++) i[e] -= o;
	let s = Math.abs(o), c = Math.abs(o);
	return i.forEach((e, t) => {
		s = Math.max(s, -e, -(e + r[t])), c = Math.max(c, e + r[t], e);
	}), {
		lefts: i,
		widths: r,
		left: s,
		right: c
	};
}
function L(e, t) {
	if (!wt(e)) {
		let n = Tt(e, t);
		return {
			left: n / 2,
			right: n / 2
		};
	}
	let { left: n, right: r } = I(e, t, !1);
	return {
		left: n,
		right: r
	};
}
function Tt(e, t) {
	return e.reduce((e, n) => e + St(n, t), 0);
}
var Et = (e) => e.fontSize * .75;
function R(e, t) {
	if (!wt(e)) {
		let n = xt(e) ? Tt(e, t) : t.measureText(yt(e), t.fontSize, t.font?.css), r = Math.max(t.minNodeWidth, n + Et(t)) / 2;
		return {
			left: r,
			right: r
		};
	}
	let { left: n, right: r } = I(e, t, !1), i = Et(t) / 2;
	return {
		left: Math.max(t.minNodeWidth / 2, n + i),
		right: Math.max(t.minNodeWidth / 2, r + i)
	};
}
function Dt(e, t) {
	if (e.shared) return 2 * Math.max(...Object.values(R(e.shared.label, t)));
	if (e.label.length === 0) return 0;
	let { left: n, right: r } = R(e.label, t);
	return 2 * Math.max(n, r);
}
function Ot(e, t) {
	let { left: n, right: r } = R(e.triangleYield ?? [], t);
	return 2 * Math.max(n, r);
}
function z(e, t) {
	if (!t.measureMath) return 0;
	let n = 0;
	for (let r of e.label) {
		if (r.script !== "math") continue;
		let e = t.measureMath(r.text, r.display ?? !1, t.fontSize).heightPx;
		e > n && (n = e);
	}
	return n;
}
function kt(e, t) {
	let n;
	for (let r of t) {
		if (!r.node.shared) continue;
		let i = (e) => e.filter((e) => Math.abs(e.y - r.y) < .5);
		if (i(t).some((e) => e.x < r.x - 1e-6)) continue;
		let a = i(e);
		if (a.length === 0) continue;
		let o = a.reduce((e, t) => t.x > e.x ? t : e);
		if (o.node.path !== r.node.shared.path) continue;
		let s = o.x - r.x;
		(!n || s > n.offset) && (n = {
			offset: s,
			slot: r.node.path
		});
	}
	return n;
}
function At(e, t, n = []) {
	return n.push({
		node: e.node,
		x: e.localX + t,
		y: e.top
	}), e.children.forEach((e) => At(e, t, n)), n;
}
var jt = 30;
function Mt(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (e.sentence) return r;
	let i = /* @__PURE__ */ new Map(), a = (e) => {
		i.set(e.path, e), e.children.forEach(a);
	};
	a(e);
	let o = (t) => t.split("-").length - (e.rows ? 2 : 1);
	for (let a of E(e)) {
		let { shape: e } = m(a.tag, t, n.branchWidthPt);
		if (e !== "square" && e !== "rounded") continue;
		let s = [{
			path: a.fromPath,
			anchor: a.fromAnchor,
			occurrence: a.fromOccurrence,
			other: a.toPath
		}, {
			path: a.toPath,
			anchor: a.toAnchor,
			occurrence: a.toOccurrence,
			other: a.fromPath
		}];
		for (let e of s) {
			let t = i.get(e.path);
			if (!t) continue;
			let a = e.anchor === void 0 ? 0 : Nt(t.label, e.anchor, e.occurrence ?? 0, n);
			a !== void 0 && r.set(e.path, [...r.get(e.path) ?? [], {
				dx: a,
				otherDepth: o(e.other)
			}]);
		}
	}
	return r;
}
function Nt(e, t, n, r) {
	let i = e.flatMap((e, n) => e.anchor === t ? [n] : [])[n];
	if (i === void 0) return;
	let { lefts: a, widths: o } = I(e, r, !e.some((e) => e.script === "math")), s = Math.min(i + (e[i].anchorSpan ?? 1), e.length) - 1;
	return (a[i] + a[s] + o[s]) / 2;
}
var Pt = .25, Ft = .5;
function It(e, t, n) {
	let { rowY: r, scaleY: i, opts: a } = n, o = r[e] * i;
	if (!t) return o;
	let s = qt * a.fontSize;
	return o + s * i + Lt(s, r[e + 1] - r[e] - s, i);
}
function Lt(e, t, n) {
	if (e === 0 || n >= 1) return 0;
	let r = (t + e) * n - e / 3;
	return Math.max(e * n, Math.min(e, r)) - e * n;
}
function Rt(e, t = 1) {
	return Lt(e.drop ?? 0, e.rowBelow, t);
}
function zt(e, t) {
	return t && e.label.length === 0 && (e.children.length > 0 || e.isTriangle);
}
function Bt(e, t, n) {
	if (e.label.length === 0) return t;
	let r = t + n.fontSize + n.labelGap, i = z(e, n);
	return i > 0 ? Math.max(r, t + i + n.labelGap) : r;
}
function B(e, t) {
	let n = t.fontSize, r = e.some((e) => e.script === "math") && t.measureMath ? Math.max(...e.filter((e) => e.script === "math").map((e) => t.measureMath(e.text, e.display ?? !1, n).heightPx)) : 0, i = e.some((e) => e.script === "sup") ? .1 * n : .25 * n, a = n * (e.some((e) => e.script === "sub") ? 1.45 : 1.25);
	return [r > 0 ? 0 : i, Math.max(a, r)];
}
function V(e, t) {
	let n = {
		text: new N(),
		line: new N()
	}, r = (e) => {
		Vt(e, t, n), e.children.forEach(r);
	};
	return r(e), n;
}
function Vt(e, t, { text: n, line: r }) {
	let { opts: i, rowY: a, scaleY: o, widen: s } = t;
	{
		let { node: c, localX: l, top: d } = e;
		if (c.shared) {
			if (c.path === t.skip) return;
			let r = e.width / 2 * s, [a, o] = B(c.shared.label, i);
			n.box(l - r, d + a, l + r, d + o);
			return;
		}
		if (c.label.length > 0) {
			let { left: e, right: t } = R(c.label, i), [r, a] = B(c.label, i);
			n.box(l - e * s, d + r, l + t * s, d + a);
		} else r.box(l - .5 * s, d, l + .5 * s, d + 1);
		for (let e of t.legs.get(c.path) ?? []) {
			let t = d + B(c.label, i)[1], n = (a[e.otherDepth] ?? a[a.length - 1]) * o + i.fontSize * 1.3, f = l + e.dx * s;
			r.segment({
				x: f,
				y: t
			}, {
				x: f,
				y: Math.max(t, n) + jt
			}, u(i.branchWidthPt) / 2 * s);
		}
		let f = Bt(c, d, i), p = Math.max((a[e.depth + 1] ?? a[e.depth] + i.rowHeight) * o, f + 4);
		if (c.isTriangle) {
			let e = Ot(c, i) * s;
			r.polygon([
				{
					x: l,
					y: f
				},
				{
					x: l + e / 2,
					y: p
				},
				{
					x: l - e / 2,
					y: p
				}
			]);
			let [t, a] = B(c.triangleYield ?? [], i);
			n.box(l - e / 2, p + t, l + e / 2, p + a);
		} else if (c.roof) {
			let t = Math.min(...e.children.map((e) => e.localX - Math.max(e.width, i.minNodeWidth) / 2 * s)), n = Math.max(...e.children.map((e) => e.localX + Math.max(e.width, i.minNodeWidth) / 2 * s));
			r.polygon([
				{
					x: l,
					y: f
				},
				{
					x: n,
					y: p
				},
				{
					x: t,
					y: p
				}
			]);
		} else e.children.forEach((e, t) => {
			let n = c.branchStyles?.[t];
			n?.lineType === "none" || e.node.shared || r.segment({
				x: l,
				y: f
			}, {
				x: e.localX,
				y: e.top
			}, u(n?.widthPt ?? i.branchWidthPt) / 2 * s);
		});
		for (let n of t.domains.get(c.path) ?? []) Ht(e, n, t, r);
	}
}
function Ht(e, t, n, r) {
	let { opts: i, rowY: a, scaleY: o, widen: s } = n, c = u(t.paddingPt), l = c * s, d = [], f = (e, t, n, r) => d.push({
		x: e - l,
		y: t - c
	}, {
		x: n + l,
		y: t - c
	}, {
		x: n + l,
		y: r + c
	}, {
		x: e - l,
		y: r + c
	}), p = (e) => {
		if (!e.node.shared) {
			if (e.node.label.length > 0) {
				let { left: t, right: n } = L(e.node.label, i), r = Math.max(e.top + i.fontSize * 1.25, e.top + z(e.node, i));
				f(e.localX - t * s, e.top + i.fontSize * .1, e.localX + n * s, r);
			} else d.push({
				x: e.localX,
				y: e.top - c
			});
			if (e.node.isTriangle) {
				let t = Bt(e.node, e.top, i), n = Math.max((a[e.depth + 1] ?? a[e.depth] + i.rowHeight) * o, t + 4), r = e.node.triangleYield ? n + i.fontSize * 1.25 : n;
				f(e.localX - e.width / 2 * s, n, e.localX + e.width / 2 * s, r);
			}
			e.children.forEach(p);
		}
	};
	if (p(e), t.shape === "hull") {
		let t = e.node.label.length > 0 ? e.top + i.fontSize * .1 - c - i.fontSize * .6 : e.top - c;
		r.polygon(_t({
			x: e.localX,
			y: t
		}, d));
		return;
	}
	let m = Math.min(...d.map((e) => e.x)), h = Math.min(...d.map((e) => e.y)), g = Math.max(...d.map((e) => e.x)), _ = Math.max(...d.map((e) => e.y));
	if (t.shape === "square" || t.shape === "rounded") {
		r.box(m, h, g, _);
		return;
	}
	let v = (g - m) * (Math.SQRT2 - 1) / 2, y = (_ - h) * (Math.SQRT2 - 1) / 2;
	r.ellipse(m - v, h - y, g + v, _ + y);
}
function Ut(e, t, n) {
	let r = n.fontSize;
	return Math.max(P(e.text, t.text, n.siblingGap), P(e.text, t.line, Pt * r), P(e.line, t.text, Pt * r), P(e.line, t.line, Ft * r));
}
function Wt(e, t, n, r, i = e.path) {
	let { opts: a } = r, o = It(t, zt(e, n), r), s = Dt(e, a);
	if (e.isTriangle || vt(e)) {
		let n = {
			node: e,
			localX: 0,
			width: e.isTriangle ? Math.max(s, Ot(e, a)) : s,
			top: o,
			depth: t,
			children: []
		};
		return {
			root: n,
			shape: V(n, r)
		};
	}
	let c = e.children.length - 1, l = e.children.map((n, a) => Wt(n, t + 1, e.roof === !0, r, a === c ? i : n.path)), u = {
		text: new N(),
		line: new N()
	}, d = [], f = [], p = !1;
	l.forEach((e, t) => {
		let n = t === 0 ? 0 : Math.max(d[t - 1], Ut(u, e.shape, a)), i = t === 0 ? void 0 : kt(f, At(e.root, 0));
		i && i.offset >= d[t - 1] && Ut(u, V(e.root, {
			...r,
			skip: i.slot
		}), a) <= i.offset + .5 && (n = i.offset, p = !0), d.push(n), u.text.add(e.shape.text, n), u.line.add(e.shape.line, n), At(e.root, n, f);
	});
	let m = e.children.filter((t, n) => e.branchStyles?.[n]?.lineType !== "none").length, h = d.length - 1;
	if (!p && !e.roof && !zt(e, n) && m >= 2 && h > 0) {
		let e = l[0].root.top - o, t = (d[h] - d[0]) / 2;
		if (e > 0) {
			r.needed.set(i, [...r.needed.get(i) ?? [], t / e]);
			let n = Math.max(0, (r.slopes.get(i) ?? 0) * e - t) * 2;
			n > 0 && d.forEach((e, t) => d[t] += n * t / h);
		}
	}
	let g = l.map((e, t) => H(e.root, d[t])), _ = (g[0].localX + g[h].localX) / 2, v = {
		node: e,
		localX: 0,
		width: s,
		top: o,
		depth: t,
		children: g.map((e) => H(e, -_))
	}, y = Gt(v, a);
	if (y) return {
		root: y,
		shape: V(y, r)
	};
	let b = {
		text: new N(),
		line: new N()
	};
	return l.forEach((e, t) => {
		b.text.add(e.shape.text, d[t] - _), b.line.add(e.shape.line, d[t] - _);
	}), Vt(v, r, b), {
		root: v,
		shape: b
	};
}
function Gt(e, t) {
	let r = e.node.label.length > 0 ? t.rowHeight - t.fontSize - t.labelGap : t.rowHeight;
	if (r <= 0 || e.children.length < 2 || e.node.roof) return null;
	let i = !1, a = (e, o, s) => {
		let c = n(e.node), l = s * (r + o * t.rowHeight) - e.localX;
		return c < 0 ? l * s <= 0 ? e : (i = !0, H(e, l)) : {
			...e,
			children: e.children.map((e, t) => t === c ? a(e, o + 1, s) : e)
		};
	}, o = e.children.length - 1, s = e.children.map((e, t) => (t === 0 || t === o) && n(e.node) >= 0 ? a(e, 0, e.localX / r) : e);
	return i ? {
		...e,
		children: s
	} : null;
}
function H(e, t) {
	return {
		...e,
		localX: e.localX + t,
		children: e.children.map((e) => H(e, t))
	};
}
function Kt(e, t, n, r, i, a, o = !1) {
	let s = zt(e.node, o) ? qt * r.fontSize : 0, c = i[t] + s, l = {
		node: e.node,
		x: e.localX + n,
		y: c,
		...s > 0 && { drop: s },
		width: e.width,
		depth: t,
		rowBelow: i[t + 1] - c,
		children: e.children.map((o) => Kt(o, t + 1, n, r, i, a, e.node.roof === !0))
	};
	return a.set(e.node.path, l), l;
}
var qt = .6;
function Jt(e, t) {
	let n = [], r = 0;
	function i(e, a) {
		a > r && (r = a);
		let o = z(e, t);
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
function Yt(e, t = {}) {
	let n = {
		...F,
		...t
	}, r = /* @__PURE__ */ new Map();
	for (let t of e.domains ?? []) r.set(t.path, [...r.get(t.path) ?? [], t]);
	let i = n.lineStyles ? Mt(e, n.lineStyles, n) : /* @__PURE__ */ new Map();
	if (!e.rows) {
		let { root: t, width: a, height: o, nodesByPath: s } = en(e, n, r, i);
		return {
			root: t,
			width: a,
			height: o,
			nodesByPath: s
		};
	}
	return $t(e, e.rows, n, r, i);
}
var Xt = 3, Zt = 2, Qt = 2.5;
function $t(e, t, n, r, i) {
	let a = e.children.map((e) => en(e, n, r, i)), o = Math.max(...t) + 1, s = Xt * n.fontSize * (e.gap?.trees ?? 1), c = (e.sentence ? Qt : Zt) * n.fontSize * (e.gap?.rows ?? 1), l = [], u = Array.from({ length: o }, (e, r) => {
		let i = {
			text: new N(),
			line: new N()
		}, o = [], c = -Infinity;
		return a.forEach((e, a) => {
			if (t[a] !== r) return;
			let u = c === -Infinity ? 0 : c + s, d = [...e.nodesByPath.values()].map((e) => ({
				node: e.node,
				x: e.x,
				y: e.y
			})), f = c === -Infinity ? void 0 : kt(o, d);
			f && Ut(i, e.shapeWithout(f.slot), n) <= f.offset + .5 && (u = f.offset), l[a] = u, i.text.add(e.shape.text, u), i.line.add(e.shape.line, u), o.push(...d.map((e) => ({
				...e,
				x: e.x + u
			}))), c = Math.max(c, u + e.width);
		}), c;
	}), d = Math.max(...u), f = /* @__PURE__ */ new Map(), p = 0, m = 0, h = [];
	for (let n = 0; n < o; n++) {
		let r = e.sentence ? 0 : (d - u[n]) / 2, i = 0;
		a.forEach((e, a) => {
			if (t[a] !== n) return;
			let o = r + l[a], s = (e) => {
				let t = {
					...e,
					x: e.x + o,
					y: e.y + p,
					children: e.children.map(s)
				};
				return f.set(e.node.path, t), t;
			};
			h[a] = s(e.root), i = Math.max(i, e.height);
		}), m = p + i, p = m + c;
	}
	let g = h[0], _ = {
		node: e,
		x: g.x,
		y: g.y,
		width: 0,
		depth: 0,
		rowBelow: 0,
		children: h
	};
	return f.set(e.path, _), {
		root: _,
		width: d,
		height: m,
		nodesByPath: f
	};
}
function en(e, t, n, r) {
	let i = Jt(e, t), a = {
		opts: t,
		rowY: i,
		scaleY: t.scaleY ?? 1,
		widen: 1 / Math.min(1, t.scaleX ?? 1),
		domains: n,
		legs: r
	}, o = (t) => {
		let n = {
			...a,
			slopes: t,
			needed: /* @__PURE__ */ new Map()
		};
		return {
			...Wt(e, 0, !1, n),
			needed: n.needed
		};
	}, s = /* @__PURE__ */ new Map(), c = o(s);
	for (let e = 0; e < 6; e++) {
		let e = /* @__PURE__ */ new Map();
		for (let [t, n] of c.needed) {
			let r = [...n].sort((e, t) => e - t), i = r.length - Math.max(1, Math.floor(r.length * .19999999999999996));
			i > 0 && e.set(t, Math.max(s.get(t) ?? 0, r[i - 1]));
		}
		let t = [...e].every(([e, t]) => Math.abs(t - (s.get(e) ?? 0)) < .02);
		if (s = e, c = o(s), t) break;
	}
	let { root: l, shape: u } = c, d = [u.text.extent(), u.line.extent()].filter((e) => e !== null), f = Math.min(...d.map((e) => e.min)), p = -f, m = /* @__PURE__ */ new Map(), h = Kt(l, 0, p, t, i, m), g = Math.max(...d.map((e) => e.max)) - f, _ = 0;
	for (let e of m.values()) {
		let n = z(e.node, t), r = n > 0 ? e.y + n : e.y + t.fontSize, i = e.node.isTriangle ? Math.max(r + t.labelGap + t.triangleHeight, e.y + e.rowBelow) + t.fontSize * 1.3 : r + t.fontSize * .3;
		i > _ && (_ = i);
	}
	let v = (e) => ({
		text: new N().add(e.text, p),
		line: new N().add(e.line, p)
	}), y = {
		...a,
		slopes: s,
		needed: /* @__PURE__ */ new Map()
	};
	return {
		root: h,
		width: g,
		height: _,
		nodesByPath: m,
		shape: v(u),
		shapeWithout: (e) => v(V(l, {
			...y,
			skip: e
		}))
	};
}
function tn(e) {
	return e.op === "Q" ? [e.c, e.to] : e.op === "C" ? [
		e.c1,
		e.c2,
		e.to
	] : [e.to];
}
function U(e, t = 16) {
	let n = [], r;
	for (let i of e) {
		if (i.op === "M" || i.op === "L" || !r) {
			n.push(i.to), r = i.to;
			continue;
		}
		let e = r;
		for (let r = 1; r <= t; r++) {
			let a = r / t, o = 1 - a;
			n.push(i.op === "Q" ? {
				x: o * o * e.x + 2 * o * a * i.c.x + a * a * i.to.x,
				y: o * o * e.y + 2 * o * a * i.c.y + a * a * i.to.y
			} : {
				x: o * o * o * e.x + 3 * o * o * a * i.c1.x + 3 * o * a * a * i.c2.x + a * a * a * i.to.x,
				y: o * o * o * e.y + 3 * o * o * a * i.c1.y + 3 * o * a * a * i.c2.y + a * a * a * i.to.y
			});
		}
		r = i.to;
	}
	return n;
}
function nn(e, t) {
	let n = e.v.x * t.v.y - e.v.y * t.v.x;
	if (Math.abs(n) < 1e-9) return;
	let r = ((t.p.x - e.p.x) * t.v.y - (t.p.y - e.p.y) * t.v.x) / n;
	return {
		x: e.p.x + r * e.v.x,
		y: e.p.y + r * e.v.y
	};
}
function W(e, t) {
	if (Math.abs(e.v.y) < 1e-9) return {
		x: e.p.x,
		y: t
	};
	let n = (t - e.p.y) / e.v.y;
	return {
		x: e.p.x + n * e.v.x,
		y: t
	};
}
function rn(e, t) {
	let n = Math.hypot(e.x, e.y) || 1, r = {
		x: e.y / n,
		y: -e.x / n
	}, i = {
		x: -r.x,
		y: -r.y
	}, a = (e, t, n, a) => Math.abs(r[e]) > 1e-6 && r ? Math.sign(r[e]) === t ? r : i : Math.sign(r[n]) === a ? r : i;
	switch (t) {
		case "above": return a("y", -1, "x", -1);
		case "below": return a("y", 1, "x", 1);
		case "left": return a("x", -1, "y", -1);
		case "right": return a("x", 1, "y", 1);
	}
}
function an(e, t, n) {
	let r = {
		x: e[1].x - e[0].x,
		y: e[1].y - e[0].y
	}, i = rn(r, n), a = r.x * i.y - r.y * i.x > 0;
	return e.map((n, r) => {
		let i = e[Math.max(0, r - 1)], o = e[Math.min(e.length - 1, r + 1)], s = Math.hypot(o.x - i.x, o.y - i.y) || 1, c = {
			x: (o.x - i.x) / s,
			y: (o.y - i.y) / s
		}, l = a ? {
			x: -c.y,
			y: c.x
		} : {
			x: c.y,
			y: -c.x
		};
		return {
			x: n.x + l.x * t,
			y: n.y + l.y * t
		};
	});
}
function on(e, t = {}, n = {}, r = 1, i = 1, a) {
	let o = {
		...F,
		...t
	}, s = e.root.node.paths ?? [];
	if (s.length === 0) return [];
	let c = (e) => q(e, n, r, i), l = (e) => (a ?? ((e, t) => rr(e, t, o)))(e, c(e).y), d = (e) => e.node.label.length > 0, f = (e) => Math.max(0, e.width / 2 - o.fontSize * .375), p = /* @__PURE__ */ new Map(), m = (e) => p.set(e.node, [...p.get(e.node) ?? [], e]), h = s.map((t) => {
		let n = t.toPath.startsWith(`${t.fromPath}-`), r = n ? t.fromPath : t.toPath, i = n ? t.toPath : t.fromPath, a = [];
		for (let t = r;;) {
			let n = e.nodesByPath.get(t);
			if (!n || (a.push(n), t === i)) break;
			let r = i.slice(t.length + 1).split("-")[0];
			t = `${t}-${r}`;
		}
		let s = u(t.offsetPt), p = a[a.length - 1], h = p?.node.shared ? e.nodesByPath.get(p.node.shared.path) : void 0, g = h ?? p, _, v = [];
		for (let n = 0; n + 1 < a.length; n++) {
			let r = {
				x: c(a[n]).x,
				y: l(a[n])
			}, i = c(a[n + 1]);
			if (h && n + 2 === a.length) {
				i = c(h);
				let l = h.node.path.startsWith(`${a[n].node.path}-`), u = cr(r, i, c(p), l, lr(e, c, o.fontSize), o.fontSize);
				if (u.some((e) => e.op === "C")) {
					_ = an(U(u, 32), s, t.side);
					let e = {
						x: _[1].x - _[0].x,
						y: _[1].y - _[0].y
					};
					v.push({
						p: _[0],
						v: e
					});
					continue;
				}
			}
			let u = {
				x: i.x - r.x,
				y: i.y - r.y
			}, d = rn(u, t.side);
			v.push({
				p: {
					x: r.x + d.x * s,
					y: r.y + d.y * s
				},
				v: u
			});
		}
		let y = [];
		if (v.length === 0) return sn(t, y, o);
		let b = [W(v[0], l(a[0]))], x = Math.max(6 * s, s + 12);
		for (let e = 1; e < a.length - 1; e++) {
			let t = a[e], n = c(t).y;
			if (d(t)) {
				b.push(W(v[e - 1], n)), y.push(b);
				let r = W(v[e], l(t));
				if (h && !_ && e + 2 === a.length) {
					let n = v[e], i = ((n.v.y >= 0 ? l(t) : c(t).y) - n.p.y) / n.v.y, a = c(t).x + Math.sign(n.v.x) * f(t), o = Math.abs(n.v.x) < 1e-9 ? Infinity : (a - n.p.x) / n.v.x, s = Math.max(Math.min(i, o), 0);
					r = {
						x: n.p.x + n.v.x * s,
						y: n.p.y + n.v.y * s
					};
				}
				b = [r];
				continue;
			}
			let r = nn(v[e - 1], v[e]);
			if (r && Math.hypot(r.x - c(t).x, r.y - n) <= x) b.push(r);
			else {
				let t = W(v[e - 1], n), r = W(v[e], n);
				b.push(t), Math.hypot(r.x - t.x, r.y - t.y) > 1e-6 && b.push(r);
			}
		}
		let S = v[v.length - 1];
		if (_) {
			let e = b[b.length - 1], t = S.v, n = (e) => (e.x - _[0].x) * t.x + (e.y - _[0].y) * t.y, r = 1;
			for (; r < _.length - 1 && n(_[r]) <= n(e);) r++;
			b.push(..._.slice(r));
			let [i, a] = _.slice(-2);
			S = {
				p: a,
				v: {
					x: a.x - i.x,
					y: a.y - i.y
				}
			};
		} else if (h) {
			let e = c(h), n = ((S.v.y >= 0 ? e.y : l(h)) - S.p.y) / S.v.y, r = e.x - Math.sign(S.v.x) * f(h), i = Math.abs(S.v.x) < 1e-9 ? -Infinity : (r - S.p.x) / S.v.x, a = rn(S.v, t.side), o = S.v.x ** 2 + S.v.y ** 2, u = ((e.x + a.x * s - S.p.x) * S.v.x + (e.y + a.y * s - S.p.y) * S.v.y) / o, d = Math.min(Math.max(n, i), u);
			b.push({
				x: S.p.x + S.v.x * d,
				y: S.p.y + S.v.y * d
			});
		} else b.push(W(S, c(g).y));
		y.push(b);
		let C = y[0], w = y[y.length - 1];
		return m({
			node: a[0],
			line: v[0],
			run: C,
			index: 0
		}), m({
			node: g,
			line: S,
			run: w,
			index: w.length - 1
		}), sn(t, y, o);
	});
	for (let [e, t] of p) {
		if (t.length !== 2 || d(e)) continue;
		let [n, r] = t, i = nn(n.line, r.line), a = Math.max(...h.filter((e) => e.runs.includes(n.run) || e.runs.includes(r.run)).map((e) => u(e.spec.offsetPt)));
		!i || Math.hypot(i.x - c(e).x, i.y - c(e).y) > Math.max(6 * a, a + 12) || (n.run[n.index] = i, r.run[r.index] = i);
	}
	for (let e of h) {
		e.spec.toPath.startsWith(`${e.spec.fromPath}-`) || (e.runs = e.runs.reverse().map((e) => [...e].reverse()));
		let t = e.runs[0], n = e.runs[e.runs.length - 1];
		t && dn(t, 0, 1, un(e.spec.headFrom, e.sizeFrom)), n && dn(n, n.length - 1, -1, un(e.spec.headTo, e.sizeTo));
	}
	return h;
}
function sn(e, t, n) {
	let r = u(e.widthPt ?? n.branchWidthPt);
	return {
		spec: e,
		runs: t,
		widthPx: r,
		sizeFrom: o(r, n.fontSize, e.sizeFrom),
		sizeTo: o(r, n.fontSize, e.sizeTo)
	};
}
function cn(e) {
	return e === "circle" || e === "square" || e === "diamond";
}
function ln(e, t) {
	return (e === "circle" ? .7 : e === "square" ? .62 : .9) * t / 2;
}
function un(e, t) {
	return e === "none" ? 0 : (cn(e) ? ln(e, t) : .2 * t) + 1;
}
function dn(e, t, n, r) {
	let i = e[t], a = e[t + n];
	if (!a || r <= 0) return;
	let o = Math.hypot(a.x - i.x, a.y - i.y);
	if (o < r && e.length > 2) {
		e.splice(t, 1), dn(e, n === 1 ? t : t - 1, n, r - o);
		return;
	}
	o <= r * 2 || (e[t] = {
		x: i.x + (a.x - i.x) * r / o,
		y: i.y + (a.y - i.y) * r / o
	});
}
function fn(e, t, n) {
	let r = [{
		op: "M",
		to: e[0]
	}];
	if (!t) {
		for (let t of e.slice(1)) r.push({
			op: "L",
			to: t
		});
		return r;
	}
	let i = Math.max(1.5, n * 1.2), a = Math.max(3, n * 2 + 2);
	for (let t = 1; t < e.length; t++) {
		let n = e[t - 1], o = e[t], s = Math.hypot(o.x - n.x, o.y - n.y), c = (o.x - n.x) / (s || 1), l = (o.y - n.y) / (s || 1), u = Math.min(a / 2, s / 4), d = (e, t) => ({
			x: n.x + c * e - l * t,
			y: n.y + l * e + c * t
		}), f = Math.max(1, Math.round((s - 2 * u) / a)), p = (s - 2 * u) / f;
		r.push({
			op: "L",
			to: d(u, 0)
		});
		for (let e = 0; e < f; e++) {
			let t = u + e * p;
			r.push({
				op: "Q",
				c: d(t + p / 2, (e % 2 == 0 ? 2 : -2) * i),
				to: d(t + p, 0)
			});
		}
		r.push({
			op: "L",
			to: o
		});
	}
	return r;
}
function pn(e) {
	return e.map((e) => `${e.op} ${tn(e).map((e) => `${e.x},${e.y}`).join(" ")}`).join(" ");
}
function mn(e, t, n) {
	let r = 1 - n;
	switch (t.op) {
		case "M": return t.to;
		case "L": return {
			x: r * e.x + n * t.to.x,
			y: r * e.y + n * t.to.y
		};
		case "Q": return {
			x: r * r * e.x + 2 * r * n * t.c.x + n * n * t.to.x,
			y: r * r * e.y + 2 * r * n * t.c.y + n * n * t.to.y
		};
		case "C": return {
			x: r * r * r * e.x + 3 * r * r * n * t.c1.x + 3 * r * n * n * t.c2.x + n * n * n * t.to.x,
			y: r * r * r * e.y + 3 * r * r * n * t.c1.y + 3 * r * n * n * t.c2.y + n * n * n * t.to.y
		};
	}
}
var G = (e, t, n) => ({
	x: e.x + (t.x - e.x) * n,
	y: e.y + (t.y - e.y) * n
});
function hn(e, t, n, r) {
	let i = (e, t, n) => {
		if (t.op === "L" || t.op === "M") return {
			op: t.op,
			to: G(e, t.to, n)
		};
		if (t.op === "Q") {
			let r = G(e, t.c, n);
			return {
				op: "Q",
				c: r,
				to: G(r, G(t.c, t.to, n), n)
			};
		}
		let r = G(e, t.c1, n), i = G(t.c1, t.c2, n), a = G(t.c2, t.to, n), o = G(r, i, n);
		return {
			op: "C",
			c1: r,
			c2: o,
			to: G(o, G(i, a, n), n)
		};
	}, a = (e, t) => {
		if (e.op === "L" || e.op === "M") return {
			op: e.op,
			to: e.to
		};
		if (e.op === "Q") return {
			op: "Q",
			c: G(e.c, e.to, t),
			to: e.to
		};
		let n = G(e.c1, e.c2, t), r = G(e.c2, e.to, t);
		return {
			op: "C",
			c1: G(n, r, t),
			c2: r,
			to: e.to
		};
	}, o = i(e, t, r);
	return n <= 0 ? o : a(o, n / r);
}
function gn(e) {
	let t = [], n = 0;
	for (let r of e) {
		let e = r[0].to;
		for (let i of r.slice(1)) {
			let r = i.op === "L" ? Math.max(1, Math.ceil(Math.hypot(i.to.x - e.x, i.to.y - e.y) / 4)) : 24, a = e;
			for (let o = 1; o <= r; o++) {
				let s = mn(e, i, o / r), c = Math.hypot(s.x - a.x, s.y - a.y);
				n += c, t.push({
					p: s,
					s: n,
					tangent: {
						x: (s.x - a.x) / (c || 1),
						y: (s.y - a.y) / (c || 1)
					}
				}), a = s;
			}
			e = i.to;
		}
	}
	return t;
}
function _n(e, t, n, r, i) {
	if (t.length === 0) return;
	let a = e.map((e) => gn([e])).reduce((e, t) => (t.at(-1)?.s ?? 0) > (e.at(-1)?.s ?? 0) ? t : e, []), o = i ? gn(e) : a;
	if (o.length === 0) return;
	let s = o[o.length - 1].s, c = o.find((e) => e.s >= s / 2) ?? o[o.length - 1];
	i && (c = o.reduce((e, t) => Math.hypot(t.p.x - i.x, t.p.y - i.y) < Math.hypot(e.p.x - i.x, e.p.y - i.y) ? t : e));
	let l = L(t, r), u = l.left + l.right, d = vn(t, r), f = i ?? c.p;
	if (n !== "on") {
		let e = {
			x: c.tangent.y,
			y: -c.tangent.x
		};
		(Math.abs(e.y) > 1e-6 ? e.y < 0 : e.x < 0) != (n === "above") && (e = {
			x: -e.x,
			y: -e.y
		});
		let t = Math.abs(e.x) * (u / 2) + Math.abs(e.y) * (d / 2) + 3;
		f = {
			x: f.x + e.x * t,
			y: f.y + e.y * t
		};
	}
	return {
		segments: t,
		center: f,
		box: {
			x: f.x - u / 2,
			y: f.y - d / 2,
			w: u,
			h: d
		},
		baselineY: f.y + r.fontSize * .35
	};
}
function vn(e, t) {
	return Math.max(t.fontSize * 1.1, z({
		path: "",
		label: e,
		children: [],
		isTriangle: !1
	}, t));
}
function yn(e, t) {
	let n = t.x - 3, r = t.y - 3, i = t.x + t.w + 3, a = t.y + t.h + 3, o = (e) => e.x > n && e.x < i && e.y > r && e.y < a, s = [];
	for (let t of e) {
		let e = null, n = t[0].to;
		o(n) || (e = [{
			op: "M",
			to: n
		}]);
		for (let r of t.slice(1)) {
			let t = [0], i = o(n);
			for (let e = 1; e <= 48; e++) {
				let a = e / 48;
				if (o(mn(n, r, a)) !== i) {
					let s = (e - 1) / 48, c = a;
					for (let e = 0; e < 20; e++) {
						let e = (s + c) / 2;
						o(mn(n, r, e)) === i ? s = e : c = e;
					}
					t.push((s + c) / 2), i = !i;
				}
			}
			t.push(1);
			let a = o(n);
			for (let i = 0; i + 1 < t.length; i++) {
				if (a) e &&= (s.push(e), null);
				else {
					let a = hn(n, r, t[i], t[i + 1]);
					e ||= [{
						op: "M",
						to: mn(n, r, t[i])
					}], e.push(a);
				}
				a = !a;
			}
			n = r.to;
		}
		e && e.length > 1 && s.push(e);
	}
	return s;
}
function bn(e) {
	return [{
		x: e.box.x,
		y: e.box.y
	}, {
		x: e.box.x + e.box.w,
		y: e.box.y + e.box.h
	}];
}
function xn(e, t, n, r) {
	if (!t) return { runs: e };
	let i = _n(e, t.segments, t.position, n, r);
	return i ? {
		runs: t.position === "on" ? yn(e, i.box) : e,
		label: i
	} : { runs: e };
}
function Sn(e, t, n, r, i, a) {
	let o = [], s = (e, t, n, r) => o.push({
		x: e - a,
		y: t - a
	}, {
		x: n + a,
		y: t - a
	}, {
		x: n + a,
		y: r + a
	}, {
		x: e - a,
		y: r + a
	}), c = (e) => {
		if (e.node.shared) return;
		let l = q(e, n, r, i);
		if (e.node.label.length > 0) {
			let n = J(l.y, t, !0), { left: r, right: i } = L(e.node.label, t), a = Math.max(n.labelY + t.fontSize * .25, l.y + z(e.node, t));
			s(l.x - r, l.y + t.fontSize * .1, l.x + i, a);
		} else o.push({
			x: l.x,
			y: l.y - a
		});
		if (e.node.isTriangle) {
			let n = Y(e, l.y, t, i), r = e.node.triangleYield ? n.yieldTextY + t.fontSize * .25 : n.baseY;
			s(l.x - e.width / 2, n.baseY, l.x + e.width / 2, r);
		}
		e.children.forEach(c);
	};
	return c(e), o;
}
function Cn(e, t = {}, n = {}, r = 1, i = 1) {
	let a = {
		...F,
		...t
	};
	return (e.root.node.domains ?? []).flatMap((t) => {
		let o = e.nodesByPath.get(t.path);
		if (!o) return [];
		let s = Sn(o, a, n, r, i, u(t.paddingPt));
		if (t.shape === "hull") {
			let e = q(o, n, r, i), c = u(t.paddingPt), l = o.node.label.length > 0 ? e.y + a.fontSize * .1 - c - a.fontSize * .6 : e.y - c;
			return [{
				spec: t,
				kind: "polygon",
				points: _t({
					x: e.x,
					y: l
				}, s)
			}];
		}
		let c = Math.min(...s.map((e) => e.x)), l = Math.min(...s.map((e) => e.y)), d = Math.max(...s.map((e) => e.x)), f = Math.max(...s.map((e) => e.y));
		if (t.shape === "square") return [{
			spec: t,
			kind: "rect",
			box: {
				x: c,
				y: l,
				w: d - c,
				h: f - l
			}
		}];
		if (t.shape === "rounded") {
			let e = {
				x: c,
				y: l,
				w: d - c,
				h: f - l
			};
			return [{
				spec: t,
				kind: "rect",
				box: e,
				radius: Math.min(wn * a.fontSize, e.w / 2, e.h / 2)
			}];
		}
		let p = (d - c) * Math.SQRT2, m = (f - l) * Math.SQRT2;
		return [{
			spec: t,
			kind: "ellipse",
			box: {
				x: (c + d - p) / 2,
				y: (l + f - m) / 2,
				w: p,
				h: m
			}
		}];
	});
}
var wn = .5;
function Tn(e) {
	return e.kind === "polygon" ? e.points : [{
		x: e.box.x,
		y: e.box.y
	}, {
		x: e.box.x + e.box.w,
		y: e.box.y + e.box.h
	}];
}
function En(e, t, n, r, i, a, o = 1, s = 1) {
	let c = r.fontSize, l = e.map((e) => {
		let l = m(e.tag, i, r.branchWidthPt, r.fontSize), u = l.side === "above" ? -1 : 1, d = (i) => {
			let l = i === "from" ? e.fromPath : e.toPath, d = i === "from" ? e.fromAnchor : e.toAnchor, f = (i === "from" ? e.fromOccurrence : e.toOccurrence) ?? 0, p = d === void 0 ? void 0 : Vr(l, d, t, n, r, o, s, f), m = t.nodesByPath.get(l), h = m ? {
				x: m.x * o,
				baseline: m.y * s + c,
				sub: !1,
				sup: !1
			} : {
				x: 0,
				baseline: c,
				sub: !1,
				sup: !1
			}, g = p ?? h, _ = a[Hr(e.id, i)], v = g.x + (_?.dx ?? 0) * o, y = g.baseline + (_?.dy ?? 0) * s, b = u > 0 ? jn * c + (g.sub ? Mn * c : 0) + An * c : Nn * c + (g.sup ? Pn * c : 0) - An * c;
			return {
				x: v,
				middle: y - An * c,
				out: b
			};
		};
		return {
			connector: e,
			style: l,
			sign: u,
			from: d("from"),
			to: d("to")
		};
	}), u = l.map(({ style: e, sign: t, from: n, to: i }) => {
		let a = Math.max(n.out, i.out), o = e.label, s = o ? vn(o.segments, r) : 0, l = o ? o.position === "on" ? s / 2 + 3 : o.position === (t > 0 ? "below" : "above") ? 0 : s + 6 : 0, u = a + Math.max(Rn * c, l);
		if (e.shape !== "curve") return {
			depth: Math.max(a + zn * c, u),
			chord: 0,
			least: u
		};
		let d = Ln * (Math.abs(i.x - n.x) / 2), f = Math.min(d, a + In * Fn * c);
		return f >= u ? {
			depth: f,
			chord: 0,
			least: u
		} : l === 0 ? {
			depth: a + d,
			chord: a,
			least: a + 1
		} : {
			depth: u,
			chord: 0,
			least: u
		};
	}), d = u.map((e) => e.depth), f = l.map((e, t) => t).sort((e, t) => Math.abs(l[e].to.x - l[e].from.x) - Math.abs(l[t].to.x - l[t].from.x)), p = (e) => [Math.min(l[e].from.x, l[e].to.x), Math.max(l[e].from.x, l[e].to.x)], h = [];
	for (let e of f) {
		let [t, n] = p(e);
		for (let r of h) {
			let [i, a] = p(r);
			l[r].connector.fromPath === l[e].connector.fromPath && l[r].sign === l[e].sign && Math.min(n, a) - Math.max(t, i) > 0 && (d[e] = Math.max(d[e], d[r] + Bn * c));
		}
		h.push(e);
	}
	return l.map(({ connector: e, style: t, sign: n, from: r, to: i }, o) => {
		let l = t.shape !== "curve", f = l ? e.id : Ur(e.id), p = a[f]?.dy ?? 0, m = (r.middle + i.middle) / 2, h = Math.max(r.out, i.out), { chord: g, least: _ } = u[o], v = Math.max(_, d[o] + n * p * s);
		if (l) {
			let a = {
				x: r.x,
				y: r.middle + n * r.out
			}, o = {
				x: i.x,
				y: i.middle + n * i.out
			}, s = {
				x: (r.x + i.x) / 2,
				y: m + n * v
			};
			return {
				connector: e,
				from: a,
				to: o,
				style: t,
				route: {
					shape: "square",
					bend: s,
					handle: s,
					handleKey: f,
					...t.shape === "rounded" && { rounded: Vn * c }
				}
			};
		}
		let y = g === 0 && Dn(r.x, i.x, m, v, h, n, c) || Hn(r.x, i.x, m + n * g, v - g, h - g, n), b = {
			shape: "arc",
			commands: y.commands,
			handle: y.bottom,
			handleKey: f
		};
		return {
			connector: e,
			from: y.from,
			to: y.to,
			style: t,
			route: b
		};
	});
}
function Dn(e, t, n, r, i, a, o) {
	let s = Math.abs(t - e) / 2, c = i + In * Fn * o, l = c / Ln;
	if (s <= l) return;
	let u = (l * l + c * c) / (2 * c), d = Math.asin(Math.min(1, (i + u - c) / u)), f = Math.PI / 2 - d, p = l - u * Math.cos(d), m = Math.min(1, (s - l) / ((kn - 1) * l)) ** 2, h = f + Math.max(0, On * Math.PI / 180 - f) * m, g = p * Math.tan(f) / Math.tan(h);
	return Un(e, t, n + a * i, s - g, r - i, Math.tan(h), a);
}
var On = 75, kn = 4, An = .3, jn = .22, Mn = .28, Nn = .85, Pn = .3, Fn = 1.2, In = 1.25, K = Math.tan(45 * Math.PI / 180), Ln = (Math.sqrt(1 + K * K) - 1) / K, Rn = .3, zn = .6, Bn = .45, Vn = .3;
function Hn(e, t, n, r, i, a) {
	let o = Math.max(1, Math.abs(t - e) / 2), s = (e + t) / 2, c, l, u;
	if (r <= Ln * o) c = r * r / (K * o - 2 * r), u = c + r, l = Math.sqrt(u * u * o / (K * c));
	else {
		let e = (o * o + r * r) / (2 * r);
		c = e - r, l = u = e;
	}
	return Wn(e, t, s, n, l, u, c, i, a);
}
function Un(e, t, n, r, i, a, o) {
	if (!(r > 0 && i > 0) || a * r <= 2.02 * i) return;
	let s = i * (a * r - i) / (a * r - 2 * i), c = r * s / Math.sqrt(2 * s * i - i * i);
	return Wn(e, t, (e + t) / 2, n, c, s, s - i, 0, o);
}
function Wn(e, t, n, r, i, a, o, s, c) {
	let l = (e) => ({
		x: n + i * Math.cos(e),
		y: r + c * (-o + a * Math.sin(e))
	}), u = (e) => ({
		x: -i * Math.sin(e),
		y: c * a * Math.cos(e)
	}), d = Math.asin(Math.min(1, Math.max(-1, (s + o) / a))), f = Math.PI - d, [p, m] = e <= t ? [f, d] : [d, f], h = Math.max(1, Math.ceil(Math.abs(m - p) / (Math.PI / 2))), g = [{
		op: "M",
		to: l(p)
	}];
	for (let e = 0; e < h; e++) {
		let t = p + (m - p) * e / h, n = p + (m - p) * (e + 1) / h, r = 4 / 3 * Math.tan((n - t) / 4), i = l(t), a = l(n), o = u(t), s = u(n);
		g.push({
			op: "C",
			c1: {
				x: i.x + r * o.x,
				y: i.y + r * o.y
			},
			c2: {
				x: a.x - r * s.x,
				y: a.y - r * s.y
			},
			to: a
		});
	}
	return {
		commands: g,
		from: l(p),
		to: l(m),
		bottom: l(Math.PI / 2)
	};
}
function Gn(e) {
	return e * 2 / 2;
}
function Kn(e, t) {
	let n = [];
	for (let t of e) {
		let e = n[n.length - 1];
		(!e || Math.hypot(t.x - e.x, t.y - e.y) > 1e-6) && n.push(t);
	}
	return t && n.length > 2 && Math.hypot(n[0].x - n[n.length - 1].x, n[0].y - n[n.length - 1].y) <= 1e-6 && n.pop(), n;
}
function qn(e, t, n) {
	let r = Kn(e, n), i = r.length;
	if (i < 2) return r;
	let a = (e, t) => {
		let n = Math.hypot(t.x - e.x, t.y - e.y);
		return {
			x: (t.y - e.y) / n,
			y: -(t.x - e.x) / n
		};
	}, o = [];
	for (let e = 0; e < i; e++) {
		let s = e > 0 ? r[e - 1] : n ? r[i - 1] : void 0, c = e < i - 1 ? r[e + 1] : n ? r[0] : void 0, l = s && a(s, r[e]), u = c && a(r[e], c);
		if (!l || !u) {
			let n = l ?? u;
			o.push({
				x: r[e].x + n.x * t,
				y: r[e].y + n.y * t
			});
			continue;
		}
		let d = {
			x: l.x + u.x,
			y: l.y + u.y
		}, f = Math.hypot(d.x, d.y), p = f / 2;
		if (p < .26) {
			o.push({
				x: r[e].x + l.x * t,
				y: r[e].y + l.y * t
			}, {
				x: r[e].x + u.x * t,
				y: r[e].y + u.y * t
			});
			continue;
		}
		let m = t / (p * f);
		o.push({
			x: r[e].x + d.x * m,
			y: r[e].y + d.y * m
		});
	}
	return o;
}
function Jn(e, t, n) {
	let r = Gn(t);
	return [qn(e, r, n), qn(e, -r, n)];
}
function Yn(e, t, n = !1) {
	return Jn(e, t, n).map((e) => $n(e, n)).join(" ");
}
function Xn(e, t) {
	return e === "arrow" ? .75 * t : e === "wedge" ? .33 * t : 0;
}
function Zn(e, t, n) {
	let r = e.slice(1).map((t, n) => Math.hypot(t.x - e[n].x, t.y - e[n].y)), i = r.reduce((e, t) => e + t, 0);
	if (t + n >= i * .9 || t <= 0 && n <= 0) return e;
	let a = (t) => {
		let n = 0;
		for (; n < r.length - 1 && t > r[n];) t -= r[n++];
		let i = r[n] > 0 ? Math.min(1, t / r[n]) : 0;
		return {
			i: n,
			p: {
				x: e[n].x + (e[n + 1].x - e[n].x) * i,
				y: e[n].y + (e[n + 1].y - e[n].y) * i
			}
		};
	}, o = a(t), s = a(i - n);
	return [
		o.p,
		...e.slice(o.i + 1, s.i + 1),
		s.p
	];
}
function Qn(e, t, n = "none", r = "none", i = 0, a = 0) {
	return Jn(Zn(U(e, 24), Xn(n, i), Xn(r, a)), t, !1);
}
function $n(e, t = !1) {
	return e.map((e, t) => `${t === 0 ? "M" : "L"} ${er(e.x)},${er(e.y)}`).join(" ") + (t ? " Z" : "");
}
var er = (e) => Math.round(e * 1e3) / 1e3;
function tr(e, t = 0) {
	let n = Math.min(t, e.w / 2, e.h / 2);
	if (n <= 0) return [
		{
			x: e.x,
			y: e.y
		},
		{
			x: e.x + e.w,
			y: e.y
		},
		{
			x: e.x + e.w,
			y: e.y + e.h
		},
		{
			x: e.x,
			y: e.y + e.h
		}
	];
	let r = (e, t, r) => Array.from({ length: 7 }, (i, a) => {
		let o = r + a * Math.PI / 12;
		return {
			x: e + n * Math.cos(o),
			y: t + n * Math.sin(o)
		};
	});
	return [
		...r(e.x + n, e.y + n, Math.PI),
		...r(e.x + e.w - n, e.y + n, -Math.PI / 2),
		...r(e.x + e.w - n, e.y + e.h - n, 0),
		...r(e.x + n, e.y + e.h - n, Math.PI / 2)
	];
}
function nr(e) {
	let t = e.x + e.w / 2, n = e.y + e.h / 2;
	return Array.from({ length: 72 }, (r, i) => ({
		x: t + e.w / 2 * Math.cos(i * Math.PI / 36),
		y: n + e.h / 2 * Math.sin(i * Math.PI / 36)
	}));
}
function q(e, t, n = 1, r = 1) {
	let i = t[e.node.path];
	return {
		x: (e.x + (i?.dx ?? 0)) * n,
		y: (e.y + (i?.dy ?? 0)) * r + Rt(e, r)
	};
}
function J(e, t, n = !0) {
	let r = n ? e + t.fontSize : e;
	return {
		topY: e,
		labelY: r,
		childEdgeY: n ? r + t.labelGap : e
	};
}
function rr(e, t, n) {
	let { childEdgeY: r } = J(t, n, e.node.label.length > 0), i = z(e.node, n);
	return i > 0 ? Math.max(r, t + i + n.labelGap) : r;
}
function Y(e, t, n, r = 1) {
	let i = rr(e, t, n), a = Math.max(t + e.rowBelow * r - Rt(e, r), i + ar);
	return {
		apexY: i,
		baseY: a,
		yieldTextY: a + n.fontSize
	};
}
function ir(e, t, n, r = 1, i = 1, a) {
	let o = q(e, t, r, i), s = Y(e, o.y, n, i), c = Infinity, l = -Infinity;
	for (let a of e.children) {
		let e = q(a, t, r, i).x, o = Math.max(a.width, n.minNodeWidth) / 2;
		c = Math.min(c, e - o), l = Math.max(l, e + o);
	}
	return e.children.length === 0 && (c = l = o.x), {
		apex: {
			x: o.x,
			y: a ?? s.apexY
		},
		left: {
			x: c,
			y: s.baseY
		},
		right: {
			x: l,
			y: s.baseY
		}
	};
}
var ar = 4;
function or(e, t, n) {
	return r(e.root, n.branchWidthPt, (e) => e in t);
}
function sr(e, t, n, r = 1, a = 1, o = (e, t) => rr(e, t, n)) {
	return i(e.root, e.nodesByPath, n.branchWidthPt).map((i) => {
		let s = q(i.from, t, r, a), c = {
			x: s.x,
			y: o(i.from, s.y)
		}, l = q(i.to, t, r, a), u = q(i.slot, t, r, a), d = lr(e, (e) => q(e, t, r, a), n.fontSize);
		return {
			...i,
			commands: cr(c, l, u, i.around, d, n.fontSize)
		};
	});
}
function cr(e, t, n, r, i, a = 16) {
	if (t.y < e.y) return ur(e, t, n, i, a);
	if (!r) return [{
		op: "M",
		to: e
	}, {
		op: "L",
		to: t
	}];
	let o = Math.sign(n.x - e.x);
	Math.abs(n.x - e.x) < 1 && (o = t.x >= e.x ? -1 : 1);
	let s = Math.max(1, t.y - e.y), c = Math.max(.2, Math.abs(n.x - e.x) / Math.max(1, n.y - e.y)), l = {
		x: e.x + o * c * s * gr,
		y: t.y
	}, u = {
		x: -o,
		y: _r
	}, d = Math.abs(t.x - l.x) * .5, f = {
		x: t.x - u.x * d,
		y: t.y - u.y * d
	};
	return [{
		op: "M",
		to: e
	}, {
		op: "C",
		c1: l,
		c2: f,
		to: t
	}];
}
function lr(e, t, n) {
	return (r, i, a) => {
		let o = -Infinity;
		for (let s of e.nodesByPath.values()) {
			if (s.node.rows || s.node.shared || s.node.label.length === 0) continue;
			let e = t(s);
			e.y > i || e.y + n * 1.3 < r || (o = Math.max(o, a * e.x + s.width / 2));
		}
		return a * o;
	};
}
function ur(e, t, n, r, i) {
	let a = i, o = Math.sign(t.x - e.x);
	o === 0 && (o = n.x > e.x ? -1 : 1);
	let s = {
		x: n.x - e.x,
		y: Math.max(1, n.y - e.y)
	}, c = Math.hypot(s.x, s.y), l = {
		x: s.x / c,
		y: s.y / c
	}, u = Math.max(n.y, e.y) + dr * a, d = pr * a, f = (r ? r(t.y - d - a, u, o) : Math.max(e.x * o, t.x * o) * o) + o * fr * a, p = (8 * u - e.y - e.y) / 6, m = (p - e.y) / Math.max(l.y, .2), h = {
		x: f,
		y: e.y
	}, g = {
		x: f,
		y: Math.min(e.y, t.y + pr * a * .5)
	}, _ = [{
		op: "M",
		to: e
	}, {
		op: "C",
		c1: {
			x: e.x + l.x * m,
			y: e.y + l.y * m
		},
		c2: {
			x: f,
			y: p
		},
		to: h
	}];
	g.y < h.y && _.push({
		op: "L",
		to: g
	});
	let v = Math.min(Math.max(d, Math.abs(f - t.x) * .6), mr * a);
	return _.push({
		op: "C",
		c1: {
			x: f,
			y: g.y - v
		},
		c2: {
			x: t.x,
			y: t.y - v
		},
		to: t
	}), _;
}
var dr = 1.9, fr = .8, pr = 1.5, mr = 2.5;
function hr(e, t = {}, n = 1, r = 1) {
	return sr(e, {}, {
		...F,
		...t
	}, n, r).map(({ commands: e, ...t }) => ({
		...t,
		d: pn(e),
		...t.lineType === "double" && { doubleD: Qn(e, u(t.widthPt)).map((e) => $n(e)).join(" ") }
	}));
}
var gr = .9, _r = .35, vr = 4, yr = .5, br = 7, X = /* @__PURE__ */ new Map();
function xr(e, t) {
	let n = X.get(e);
	if (n) return n;
	let r = t();
	return X.size >= 500 && X.delete(X.keys().next().value), X.set(e, r), r;
}
var Z = (e) => `${e.x},${e.y}`, Sr = /* @__PURE__ */ new WeakMap();
function Cr(e) {
	let t = Sr.get(e);
	return t === void 0 && (t = [
		e.minX,
		e.maxX,
		e.boxes.map((e) => `${e.x1},${e.y1},${e.x2},${e.y2}`).join(";"),
		e.segments.map((e) => `${e.a.x},${e.a.y},${e.b.x},${e.b.y}`).join(";")
	].join("|"), Sr.set(e, t)), t;
}
var wr = 340 * Math.PI / 180, Tr = .6;
function Er(e, t) {
	let n = Math.max(e.lambda, .001);
	return e.theta / (1 - n * (1 - Math.exp(-1 / n))) * (t - n * (1 - Math.exp(-t / n)));
}
function Dr(e, t) {
	let n = [{
		x: 0,
		y: 0
	}], r = 0, i = 0;
	for (let a = 0; a < t; a++) {
		let o = Er(e, (a + .5) / t);
		r += Math.cos(o) / t, i += Math.sin(o) / t, n.push({
			x: r,
			y: i
		});
	}
	return n;
}
function Or(e, t, n) {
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
function kr(e, t, n, r = 96) {
	let i = Dr(n, r), { map: a } = Or(e, t, i);
	return i.map(a);
}
function Ar(e, t, n) {
	return kr(e, t, n, 96)[48];
}
function jr(e) {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += Math.hypot(e[n].x - e[n - 1].x, e[n].y - e[n - 1].y);
	return t;
}
function Mr(e, t) {
	return Math.min(.3, e / (4 * Math.max(1, t)));
}
function Nr(e, t, n, r) {
	let i = {
		theta: n,
		lambda: .15
	};
	for (let a = 0; a < 2; a++) i = {
		theta: n,
		lambda: Mr(jr(kr(e, t, i, 32)), r)
	};
	return i;
}
function Pr(e, t, n) {
	let r = Math.max(2, Math.ceil(Math.abs(n.theta) / (Math.PI / 4))), i = Dr(n, r * 24), { rot: a, scale: o, map: s } = Or(e, t, i), c = o / r, l = [];
	for (let o = 0; o < r; o++) {
		let u = Er(n, o / r) + a, d = Er(n, (o + 1) / r) + a, f = Math.abs(d - u), p = f < 1e-6 ? c / 3 : 4 / 3 * c * Math.tan(f / 4) / f, m = o === 0 ? e : s(i[o * 24]), h = o === r - 1 ? t : s(i[(o + 1) * 24]);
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
function Fr(e, t, n) {
	return `M ${e.x},${e.y}` + Pr(e, t, n).map((e) => ` C ${e.c1.x},${e.c1.y} ${e.c2.x},${e.c2.y} ${e.to.x},${e.to.y}`).join("");
}
function Ir(e, t, n, r) {
	return xr(`fit|${Z(e)}|${Z(t)}|${Z(n)}|${r.theta}|${r.lambda}`, () => Lr(e, t, n, r));
}
function Lr(e, t, n, r) {
	let i = t.x - e.x, a = t.y - e.y, o = i * i + a * a;
	if (o < 1e-9) return r;
	let s = n.x - e.x, c = n.y - e.y, l = (s * i + c * a) / o, u = (c * i - s * a) / o, d = (e, t, n) => {
		let i = Dr({
			theta: e,
			lambda: t
		}, n), a = i[n / 2], o = i[n], s = o.x * o.x + o.y * o.y, c = (a.x * o.x + a.y * o.y) / s, d = (a.y * o.x - a.x * o.y) / s;
		return (c - l) ** 2 + (d - u) ** 2 + 1e-5 * ((e - r.theta) ** 2 + (t - r.lambda) ** 2);
	}, f = {
		theta: r.theta,
		lambda: r.lambda,
		c: d(r.theta, r.lambda, 48)
	}, p = 4 * Math.PI / 180;
	for (let e = -wr; e <= wr + 1e-9; e += p) for (let t = 0; t <= .600000001; t += .05) {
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
			let r = Math.max(-wr, Math.min(wr, f.theta + t)), i = Math.max(0, Math.min(Tr, f.lambda + n)), a = d(r, i, 96);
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
function Rr(e, t, n, r, i = 1, a = 1) {
	let o = t.nodesByPath.get(e);
	if (!o) return {
		x: 0,
		y: 0
	};
	let s = [], c = Infinity, l = -Infinity, u = (e) => {
		let t = q(e, n, i, a), o = e.node.label.length > 0, d = J(t.y, r, o), f = t.x - e.width / 2, p = t.x + e.width / 2;
		if (c = Math.min(c, f), l = Math.max(l, p), e.children.length === 0) {
			let n = o ? Math.max(d.labelY, t.y + z(e.node, r)) : t.y;
			if (e.node.isTriangle) {
				let i = Y(e, t.y, r, a);
				n = e.node.triangleYield ? i.yieldTextY : i.baseY;
			}
			let i = e.node.isTriangle ? {
				left: e.width / 2,
				right: e.width / 2
			} : L(e.node.label, r);
			s.push({
				left: f,
				right: p,
				textLeft: t.x - i.left - 2,
				textRight: t.x + i.right + 2,
				bottom: n
			});
		}
		e.children.forEach(u);
	};
	u(o);
	let d = o.children.length > 0 || o.node.isTriangle, f = (c + l) / 2;
	if (!d) return {
		x: f,
		y: s[0].bottom + br
	};
	let p = (e, t) => ({
		x: f,
		y: t + vr + r.fontSize * e
	});
	if (s.length > 1 && s.some((e) => e.textLeft <= f && f <= e.textRight)) {
		let e = [];
		for (let t of [...s].sort((e, t) => e.textLeft - t.textLeft)) {
			let n = e[e.length - 1];
			n && t.textLeft <= n[1] ? n[1] = Math.max(n[1], t.textRight) : e.push([t.textLeft, t.textRight]);
		}
		let t = e.findIndex(([e, t]) => e <= f && f <= t), n = (e) => f < e.textLeft ? e.textLeft - f : f > e.textRight ? f - e.textRight : 0, r = t > 0 ? (e[t - 1][1] + e[t][0]) / 2 : void 0, i = t >= 0 && t < e.length - 1 ? (e[t][1] + e[t + 1][0]) / 2 : void 0, a = r === void 0 ? i : i === void 0 || f - e[t][0] <= e[t][1] - f ? r : i;
		a !== void 0 && (f = a);
		let o = Math.min(...s.map(n)), c = Math.max(...s.filter((e) => n(e) - o < 1).map((e) => e.bottom));
		return p(a === void 0 ? 1 : yr, c);
	}
	let m = (e) => f < e.left ? e.left - f : f > e.right ? f - e.right : 0, h = Math.min(...s.map(m));
	return p(yr, Math.max(...s.filter((e) => m(e) === h).map((e) => e.bottom)));
}
function zr(e, t) {
	let { lefts: n, widths: r } = I(e, t, !e.some((e) => e.script === "math"));
	return n.map((e, t) => ({
		left: e,
		width: r[t]
	}));
}
function Br(e, t, n, r, i, a = 1, o = 1, s = 0) {
	let c = Vr(e, t, n, r, i, a, o, s);
	if (!c) return;
	let l = c.baseline + (c.sub ? i.fontSize * .28 : 0);
	return c.math !== void 0 && (l = Math.max(l, c.math)), {
		x: c.x,
		y: l + br
	};
}
function Vr(e, t, n, r, i, a = 1, o = 1, s = 0) {
	let c = n.nodesByPath.get(e);
	if (!c) return;
	let l = q(c, r, a, o), u = [...c.node.label.map((e, t) => ({
		s: e,
		i: t,
		inLabel: !0
	})), ...(c.node.triangleYield ?? []).map((e, t) => ({
		s: e,
		i: t,
		inLabel: !1
	}))].filter((e) => e.s.anchor === t)[s];
	if (!u) return;
	let d = u.inLabel ? c.node.label : c.node.triangleYield ?? [], f = u.i, p = u.inLabel ? J(l.y, i, !0).labelY : Y(c, l.y, i, o).yieldTextY, m = zr(d, i), h = d[f], g = Math.min(f + (h.anchorSpan ?? 1), d.length) - 1, _ = l.x + m[f].left, v = l.x + m[g].left + m[g].width, y = d.slice(f, g + 1), b = h.script === "math" && i.measureMath && u.inLabel ? l.y + z(c.node, i) : void 0;
	return {
		x: (_ + v) / 2,
		left: _,
		right: v,
		baseline: p,
		sub: y.some((e) => e.script === "sub"),
		sup: y.some((e) => e.script === "sup"),
		...b !== void 0 && { math: b }
	};
}
var Hr = (e, t) => `${e}@${t}`, Ur = (e) => `${e}@mid`;
function Wr(e, t, n, r, i, a = 1, o = 1) {
	let s = (s, c) => {
		let l = c === "from" ? e.fromAnchor : e.toAnchor, u = (c === "from" ? e.fromOccurrence : e.toOccurrence) ?? 0, d = l !== void 0 && Br(s, l, t, n, r, a, o, u) || Rr(s, t, n, r, a, o), f = i[Hr(e.id, c)];
		return f ? {
			x: d.x + f.dx * a,
			y: d.y + f.dy * o
		} : d;
	};
	return {
		from: s(e.fromPath, "from"),
		to: s(e.toPath, "to")
	};
}
function Gr(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = Math.max(70, Math.abs(r) * .75, Math.abs(n) * .35);
	return {
		x: (e.x + t.x) / 2,
		y: (e.y + t.y) / 2 + i
	};
}
function Kr(e, t) {
	let n = Gr(e, t), r = Math.atan2(t.y - n.y, t.x - n.x) - Math.atan2(n.y - e.y, n.x - e.x);
	for (; r > Math.PI;) r -= 2 * Math.PI;
	for (; r < -Math.PI;) r += 2 * Math.PI;
	return r;
}
function qr(e, t, n) {
	return Nr(e, t, Kr(e, t), n);
}
var Jr = 24;
function Yr(e, t) {
	return {
		x: (e.x + t.x) / 2,
		y: Math.max(e.y, t.y) + Jr
	};
}
var Xr = 6;
function Zr(e, t, n = 1, r = 1) {
	let i = t[Ur(e)];
	if (i) return i;
	let a = t[e];
	return a ? {
		dx: a.dx / 2 / n,
		dy: a.dy / 2 / r
	} : void 0;
}
function Qr(e, t, n, r, i, a, o, s = 1, c = 1) {
	if (t === "square" || t === "rounded") {
		let o = a ? fi(n, r, a) : Yr(n, r), s = i[e], c = {
			x: o.x + (s?.dx ?? 0),
			y: o.y + (s?.dy ?? 0)
		};
		return {
			shape: "square",
			bend: c,
			handle: c,
			handleKey: e,
			...t === "rounded" && { rounded: Xr }
		};
	}
	let l = a ? pi(n, r, a, o) : qr(n, r, o), u = Ar(n, r, l), d = Ur(e), f = Zr(e, i, s, c);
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
		curve: Ir(n, r, p, l),
		handle: p,
		handleKey: d
	};
}
function $r(e, n, r, i = 1, a = 1) {
	let o = [], s = [], c = (e, t, n) => ({
		x1: e - t / 2,
		y1: n - r.fontSize * .75,
		x2: e + t / 2,
		y2: n + r.fontSize * .25
	});
	for (let l of e.nodesByPath.values()) {
		let e = q(l, n, i, a), u = l.node.label.length > 0, d = J(e.y, r, u), f = z(l.node, r);
		if (u) {
			let { left: t, right: n } = L(l.node.label, r), i = c(e.x + (n - t) / 2, t + n, d.labelY);
			f > 0 && (i.y2 = Math.max(i.y2, e.y + f)), o.push(i);
		}
		if (l.node.isTriangle) {
			let n = Y(l, e.y, r, a), i = {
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
		if (l.node.roof && t(l.node, 0, r.branchWidthPt).lineType !== "none") {
			let { apex: e, left: t, right: o } = ir(l, n, r, i, a);
			s.push({
				a: e,
				b: t
			}, {
				a: e,
				b: o
			}, {
				a: t,
				b: o
			});
		}
	}
	for (let { from: t, to: o } of or(e, n, r)) {
		let e = q(t, n, i, a);
		s.push({
			a: {
				x: e.x,
				y: rr(t, e.y, r)
			},
			b: q(o, n, i, a)
		});
	}
	return {
		boxes: o,
		segments: s,
		minX: 0,
		maxX: e.width * i
	};
}
function ei(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a === 0 ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a));
	return Math.hypot(e.x - (t.x + o * r), e.y - (t.y + o * i));
}
function ti(e, t, n, r, i, o, s = 1, c = 1) {
	if (e.length === 0) return [];
	if (t.root.node.sentence) return En(e, t, n, r, i, o, s, c);
	let l = $r(t, n, r, s, c), u = t.height * c, d = (e, t, n) => Qr(e.id, m(e.tag, i, r.branchWidthPt, r.fontSize).shape, t, n, o, l, u, s, c), f = e.map((e) => {
		let { from: a, to: l } = Wr(e, t, n, r, o, s, c);
		return {
			connector: e,
			from: a,
			to: l,
			style: m(e.tag, i, r.branchWidthPt, r.fontSize),
			route: d(e, a, l)
		};
	}), p = (e, t) => e.slice(1).map((n, r) => ({
		a: e[r],
		b: n,
		half: t
	})), h = on(t, r, n, s, c).flatMap((e) => e.runs.flatMap((t) => p(t, a(e.widthPx, e.spec.lineType)))), g = (e) => p(ci(e.from, e.to, e.route), a(e.style.widthPx, e.style.lineType));
	for (let e of f.keys()) for (let t of ["to", "from"]) {
		let n = f[e], i = t === "to" ? n.style.headTo : n.style.headFrom;
		if (i === "none" || o[Hr(n.connector.id, t)]) continue;
		let s = [...h, ...f.flatMap((t, n) => n === e ? [] : g(t))];
		if (s.length === 0) continue;
		let c = n[t], u = (e) => {
			let n = ci(e.from, e.to, e.route), r = t === "to" ? [...n].reverse() : n, i = e[t], a = r.find((e) => Math.hypot(e.x - i.x, e.y - i.y) > 1) ?? r[r.length - 1], o = Math.hypot(i.x - a.x, i.y - a.y) || 1;
			return {
				x: (i.x - a.x) / o,
				y: (i.y - a.y) / o
			};
		};
		if (u(n).y > -.5) continue;
		let p = t === "to" ? n.style.sizeTo : n.style.sizeFrom, m = ni(i, p), _ = m.width / 2, v = Math.max(c.y - r.fontSize, ...l.boxes.filter((e) => e.y2 <= c.y && e.x1 < c.x + _ && e.x2 > c.x - _).map((e) => e.y2 - r.fontSize * .25 + r.fontSize * .1 + m.ahead)), y = (e) => {
			let n = u(e), r = e[t];
			return s.some((e) => {
				let t = e.half + 1, i = Math.max(1, Math.ceil(Math.hypot(e.b.x - e.a.x, e.b.y - e.a.y)));
				for (let a = 0; a <= i; a++) {
					let o = {
						x: e.a.x + (e.b.x - e.a.x) * a / i - r.x,
						y: e.a.y + (e.b.y - e.a.y) * a / i - r.y
					}, s = o.x * n.x + o.y * n.y, c = Math.abs(o.x * n.y - o.y * n.x);
					if (s <= m.ahead + t && s >= -m.behind - t && c <= _ + t) return !0;
				}
				return !1;
			});
		}, b = n;
		for (let e = c.y; y(b) && e - 1 >= v;) {
			--e;
			let r = {
				x: c.x,
				y: e
			}, i = t === "from" ? r : b.from, a = t === "to" ? r : b.to;
			b = {
				...b,
				from: i,
				to: a,
				route: d(n.connector, i, a)
			};
		}
		if (y(b) || (f[e] = b), i !== "arrow" && i !== "wedge") continue;
		let x = f[e], S = u(x), C = x[t], w = a(x.style.widthPx, x.style.lineType), T = m.behind + p, E = (e) => e.some((e) => {
			let t = Math.max(1, Math.ceil(Math.hypot(e.b.x - e.a.x, e.b.y - e.a.y)));
			for (let n = 0; n <= t; n++) {
				let r = {
					x: e.a.x + (e.b.x - e.a.x) * n / t - C.x,
					y: e.a.y + (e.b.y - e.a.y) * n / t - C.y
				}, i = r.x * S.x + r.y * S.y, a = Math.abs(r.x * S.y - r.y * S.x);
				if (i < -m.behind && i > -T && a <= w + e.half) return !0;
			}
			return !1;
		});
		for (let t of f.keys()) {
			let n = f[t];
			if (t === e || n.route.shape !== "square" || o[n.route.handleKey]) continue;
			let r = n.route, i = (e) => {
				let t = {
					x: r.bend.x - S.x * e,
					y: r.bend.y - S.y * e
				};
				return {
					...n,
					route: {
						...r,
						bend: t,
						handle: t
					},
					bendShift: {
						x: (n.bendShift?.x ?? 0) - S.x * e,
						y: (n.bendShift?.y ?? 0) - S.y * e
					}
				};
			};
			if (E(g(n))) for (let e = 1; e <= 2 * T; e++) {
				let n = i(e);
				if (!E(g(n))) {
					f[t] = n;
					break;
				}
			}
		}
	}
	return f;
}
function ni(e, t) {
	if (!cn(e)) return {
		ahead: .2 * t,
		behind: .8 * t,
		width: t * .8
	};
	let n = ln(e, t);
	return {
		ahead: n,
		behind: n,
		width: 2 * n
	};
}
function ri(e, t, n, r, i, a, o = 1, s = 1) {
	let c = {
		minX: 0,
		minY: 0,
		maxX: e.width * o,
		maxY: e.height * s
	}, l = (e, t) => {
		c.minX = Math.min(c.minX, e.x - t), c.maxX = Math.max(c.maxX, e.x + t), c.minY = Math.min(c.minY, e.y - t), c.maxY = Math.max(c.maxY, e.y + t);
	};
	for (let t of sr(e, r, n, o, s)) for (let e of U(t.commands, 24)) l(e, u(t.widthPt) * 2);
	for (let t of on(e, n, r, o, s)) {
		let e = 6 + t.widthPx * 2, r = xn(t.runs.map((e) => fn(e, !1, t.widthPx)), t.spec.label, n).label;
		r && bn(r).forEach((e) => l(e, 2));
		for (let n of t.runs.flat()) c.minX = Math.min(c.minX, n.x - e), c.maxX = Math.max(c.maxX, n.x + e), c.minY = Math.min(c.minY, n.y - e), c.maxY = Math.max(c.maxY, n.y + e);
	}
	for (let t of Cn(e, n, r, o, s)) {
		let e = t.spec.line ? u(t.spec.line.widthPt) : 0;
		for (let n of Tn(t)) c.minX = Math.min(c.minX, n.x - e), c.maxX = Math.max(c.maxX, n.x + e), c.minY = Math.min(c.minY, n.y - e), c.maxY = Math.max(c.maxY, n.y + e);
	}
	for (let { from: u, to: d, route: f, style: p } of ti(t, e, r, n, i, a, o, s)) {
		let e = p.label, t = xn([ai(u, d, f)], e, n, si(u, d, f)).label;
		t && bn(t).forEach((e) => l(e, 2));
		for (let e of ci(u, d, f)) c.minX = Math.min(c.minX, e.x - 6), c.maxX = Math.max(c.maxX, e.x + 6), c.minY = Math.min(c.minY, e.y - 6), c.maxY = Math.max(c.maxY, e.y);
	}
	return c;
}
function ii(e, t, n) {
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
function ai(e, t, n) {
	if (n.shape === "arc") return n.commands;
	if (n.shape === "square") {
		let r = [{
			x: e.x,
			y: n.bend.y
		}, {
			x: t.x,
			y: n.bend.y
		}];
		return n.rounded ? oi([
			e,
			...r,
			t
		], n.rounded) : [
			{
				op: "M",
				to: e
			},
			...r.map((e) => ({
				op: "L",
				to: e
			})),
			{
				op: "L",
				to: t
			}
		];
	}
	return [{
		op: "M",
		to: e
	}, ...Pr(e, t, n.curve).map((e) => ({
		op: "C",
		c1: e.c1,
		c2: e.c2,
		to: e.to
	}))];
}
function oi(e, t) {
	let n = [{
		op: "M",
		to: e[0]
	}], r = 4 / 3 * Math.tan(Math.PI / 8);
	for (let i = 1; i < e.length - 1; i++) {
		let [a, o, s] = [
			e[i - 1],
			e[i],
			e[i + 1]
		], c = Math.hypot(o.x - a.x, o.y - a.y), l = Math.hypot(s.x - o.x, s.y - o.y), u = Math.min(t, c / 2, l / 2);
		if (u < .5) {
			n.push({
				op: "L",
				to: o
			});
			continue;
		}
		let d = {
			x: (o.x - a.x) / c,
			y: (o.y - a.y) / c
		}, f = {
			x: (s.x - o.x) / l,
			y: (s.y - o.y) / l
		}, p = {
			x: o.x - d.x * u,
			y: o.y - d.y * u
		}, m = {
			x: o.x + f.x * u,
			y: o.y + f.y * u
		};
		n.push({
			op: "L",
			to: p
		}), n.push({
			op: "C",
			c1: {
				x: p.x + d.x * u * r,
				y: p.y + d.y * u * r
			},
			c2: {
				x: m.x - f.x * u * r,
				y: m.y - f.y * u * r
			},
			to: m
		});
	}
	return n.push({
		op: "L",
		to: e[e.length - 1]
	}), n;
}
function si(e, t, n) {
	return n.shape === "arc" ? n.handle : n.shape === "square" ? {
		x: (e.x + t.x) / 2,
		y: n.bend.y
	} : void 0;
}
function ci(e, t, n) {
	return n.shape === "arc" ? U(n.commands) : n.shape === "square" ? ii(e, t, n.bend.y) : kr(e, t, n.curve);
}
function li(e, t, n, r, i = 2) {
	let a = 0;
	for (let o of e) Math.hypot(o.x - t.x, o.y - t.y) < 8 || Math.hypot(o.x - n.x, o.y - n.y) < 8 || (r.boxes.some((e) => o.x > e.x1 - i && o.x < e.x2 + i && o.y > e.y1 - i && o.y < e.y2 + i) || r.segments.some((e) => o.x > Math.min(e.a.x, e.b.x) - i - 1 && o.x < Math.max(e.a.x, e.b.x) + i + 1 && o.y > Math.min(e.a.y, e.b.y) - i - 1 && o.y < Math.max(e.a.y, e.b.y) + i + 1 && ei(o, e.a, e.b) < i + 1)) && a++;
	return a;
}
function ui(e, t) {
	return t.minX === void 0 || t.maxX === void 0 ? 0 : Math.max(0, t.minX - Math.min(...e.map((e) => e.x)), Math.max(...e.map((e) => e.x)) - t.maxX);
}
var di = 6;
function fi(e, t, n) {
	let r = Yr(e, t), i = r, a = Infinity;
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
		}, c = li(ii(e, t, s.y), e, t, n, di);
		c < a && (i = s, a = c);
	}
	return i;
}
function pi(e, t, n, r) {
	return xr(`clear|${Z(e)}|${Z(t)}|${r}|${Cr(n)}`, () => mi(e, t, n, r));
}
function mi(e, t, n, r) {
	let i = Kr(e, t), a = Nr(e, t, i, r), o = Infinity, s = Infinity, c = Math.PI / 180, l = [i];
	for (let e = -340; e <= 340; e += 5) l.push(e * c);
	for (let u of l) {
		let l = Nr(e, t, u, r), d = kr(e, t, l), f = li(d, e, t, n), p = Math.abs(u - i) / (10 * c) + ui(d, n) / 24;
		(f < o || f === o && p < s) && (a = l, o = f, s = p);
	}
	return a;
}
function hi(e, t, n = {}, r = /* @__PURE__ */ new Map(), i = 1, a = 1) {
	let o = {
		...F,
		...n
	};
	return ti(t, e, {}, o, r, {}, i, a).map(({ connector: e, from: t, to: n, style: r, route: i }) => {
		let a = i.shape === "square" && !i.rounded ? `M ${t.x},${t.y} L ${t.x},${i.bend.y} L ${n.x},${i.bend.y} L ${n.x},${n.y}` : i.shape === "curve" ? Fr(t, n, i.curve) : pn(ai(t, n, i)), s = xn([ai(t, n, i)], r.label, o, si(t, n, i)), c = r.label?.position === "on" ? s.runs.map(pn) : [a], l = r.lineType === "double" ? gi(s.runs, r.widthPx, r.headFrom, r.headTo, r.sizeFrom, r.sizeTo) : void 0;
		return {
			connector: e,
			from: t,
			to: n,
			d: a,
			pieces: c,
			style: r,
			...s.label && { label: s.label },
			...l && { doublePieces: l }
		};
	});
}
function gi(e, t, n, r, i, a) {
	return e.map((o, s) => Qn(o, t, s === 0 ? n : "none", s === e.length - 1 ? r : "none", i, a).map((e) => $n(e)).join(" "));
}
function _i(e, t = {}, n = 1, r = 1) {
	let i = {
		...F,
		...t
	};
	return on(e, i, {}, n, r).map(({ spec: e, runs: t, widthPx: n, sizeFrom: r, sizeTo: a }) => {
		let o = xn(t.map((t) => fn(t, e.lineType === "wavy", n)), e.label, i), s = e.lineType === "double" ? gi(o.runs, n, e.headFrom, e.headTo, r, a) : void 0;
		return {
			spec: e,
			pieces: o.runs.map(pn),
			widthPx: n,
			sizeFrom: r,
			sizeTo: a,
			...o.label && { label: o.label },
			...s && { doublePieces: s }
		};
	});
}
function vi(e, t = {}, n = 1, r = 1) {
	return Cn(e, {
		...F,
		...t
	}, {}, n, r);
}
function yi(e, t = {}, n = 1, r = 1) {
	return ir(e, {}, {
		...F,
		...t
	}, n, r);
}
function bi(e, t, n = {}, r = /* @__PURE__ */ new Map(), i = 1, a = 1) {
	return ri(e, t, {
		...F,
		...n
	}, {}, r, {}, i, a);
}
var xi = 12, Si = {
	css: ["\"Times New Roman\""],
	cjkCss: [
		"\"Yu Mincho\"",
		"\"YuMincho\"",
		"\"Hiragino Mincho ProN\""
	],
	latin: "Times New Roman",
	eastAsia: "Yu Mincho",
	generic: "serif"
}, Ci = {
	css: ["Arial", "\"Helvetica Neue\""],
	cjkCss: [
		"\"Yu Gothic\"",
		"\"YuGothic\"",
		"\"Hiragino Sans\""
	],
	latin: "Arial",
	eastAsia: "Yu Gothic",
	generic: "sans-serif"
}, Q = (e, t, n = [
	"Regular",
	"Italic",
	"Bold",
	"BoldItalic"
]) => [
	{
		file: `${e}${n[0]}.${t}`,
		style: "normal",
		weight: "400"
	},
	{
		file: `${e}${n[1]}.${t}`,
		style: "italic",
		weight: "400"
	},
	{
		file: `${e}${n[2]}.${t}`,
		style: "normal",
		weight: "700"
	},
	{
		file: `${e}${n[3]}.${t}`,
		style: "italic",
		weight: "700"
	}
], wi = [
	{
		family: "TeX Gyre Termes",
		dir: "tex-gyre-termes",
		faces: Q("texgyretermes-", "otf", [
			"regular",
			"italic",
			"bold",
			"bolditalic"
		]),
		generic: "serif"
	},
	{
		family: "TeX Gyre Pagella",
		dir: "tex-gyre-pagella",
		faces: Q("texgyrepagella-", "otf", [
			"regular",
			"italic",
			"bold",
			"bolditalic"
		]),
		generic: "serif"
	},
	{
		family: "STIX Two Text",
		dir: "stix-two-text",
		faces: [{
			file: "STIXTwoText-Variable.woff2",
			style: "normal",
			weight: "400 700"
		}, {
			file: "STIXTwoText-Italic-Variable.woff2",
			style: "italic",
			weight: "400 700"
		}],
		generic: "serif"
	},
	{
		family: "Charis SIL",
		dir: "charis-sil",
		faces: Q("CharisSIL-", "woff2"),
		generic: "serif"
	},
	{
		family: "Gentium Plus",
		dir: "gentium-plus",
		faces: Q("GentiumPlus-", "woff2"),
		generic: "serif"
	},
	{
		family: "Libertinus Serif",
		dir: "libertinus-serif",
		faces: Q("LibertinusSerif-", "woff2"),
		generic: "serif"
	},
	{
		family: "Noto Sans",
		dir: "noto-sans",
		faces: [{
			file: "NotoSans-Variable.woff2",
			style: "normal",
			weight: "100 900"
		}, {
			file: "NotoSans-Italic-Variable.woff2",
			style: "italic",
			weight: "100 900"
		}],
		generic: "sans-serif"
	}
];
function Ti(e) {
	let t = e.replace(/\s+/g, "").toLowerCase();
	return wi.find((e) => e.family.replace(/\s+/g, "").toLowerCase() === t);
}
var Ei = (e) => `"${e.replace(/["\\]/g, "")}"`, $ = (e) => e === "serif" || e === "sans";
function Di(e = {}) {
	let t = e.face && !$(e.face) ? Ti(e.face) : void 0, n = e.face === "sans" || t?.generic === "sans-serif" ? Ci : Si, r = t?.family ?? (e.face && !$(e.face) ? e.face : n.latin), i = e.face && !$(e.face) ? [Ei(r), ...n.css] : n.css, a = e.cjkFace === "sans" ? Ci : e.cjkFace === "serif" ? Si : void 0, o = e.cjkFace && !$(e.cjkFace) ? [Ei(e.cjkFace)] : (a ?? n).cjkCss, s = e.cjkFace && !$(e.cjkFace) ? e.cjkFace : (a ?? n).eastAsia, c = t?.generic ?? n.generic, l = {
		css: [
			...i,
			...o,
			c
		].join(", "),
		latin: r,
		eastAsia: s
	};
	return e.color && e.color !== "000000" && (l.color = e.color), t && (l.bundled = t), l;
}
function Oi(e, t = {}) {
	let n = Di(t), r = (t.sizePt ?? 12) / 12, i = {
		...e,
		font: n
	};
	return r !== 1 && (i.fontSize = e.fontSize * r, i.rowHeight = e.rowHeight * r, i.siblingGap = e.siblingGap * r, i.minNodeWidth = e.minNodeWidth * r, i.labelGap = e.labelGap * r, i.triangleHeight = e.triangleHeight * r), i;
}
var ki = "0.10.0";
export { wi as BUNDLED_FONTS, bt as DEFAULT_FONT_FAMILY, xi as DEFAULT_FONT_SIZE_PT, v as ParseError, Oi as applyFontStyle, hi as arrowDrawings, o as arrowheadSize, r as branchLines, t as branchStyleOf, Ti as bundledFont, d as dashArray, F as defaultLayoutOptions, E as detectConnectors, vi as domainShapes, Yn as doubleLinePath, Rt as dropShift, nr as ellipseOutline, bi as figureBounds, wt as hasPlacedParts, Di as labelFont, L as labelSides, Yt as layoutTree, ut as parseDocument, pt as parseSentence, ht as parseTree, _i as pathLines, I as placeSegments, tr as rectOutline, m as resolveLineStyle, yi as roofTriangle, hr as sharedBranchLines, ln as smallMarkerHalf, Ct as spaceWidth, ki as version };
