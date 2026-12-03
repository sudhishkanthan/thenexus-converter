#target photoshop

/**
 * Sen-Tamil Converter & Tanglish Translation Studio by Nexus Path Studios
 * Compatible with Photoshop CS4, CS5, CS6, CC 2014 - CC 2026+
 * Standalone ScriptUI Extension Script
 */

(function () {
    // ExtendScript ES3 Polyfills (for Photoshop ScriptUI compatibility)
    if (!String.prototype.endsWith) {
        String.prototype.endsWith = function (searchString, position) {
            var subjectString = this.toString();
            if (typeof position !== 'number' || !isFinite(position) || Math.floor(position) !== position || position > subjectString.length) {
                position = subjectString.length;
            }
            position -= searchString.length;
            var lastIndex = subjectString.indexOf(searchString, position);
            return lastIndex !== -1 && lastIndex === position;
        };
    }
    if (!String.prototype.startsWith) {
        String.prototype.startsWith = function (searchString, position) {
            position = position || 0;
            return this.indexOf(searchString, position) === position;
        };
    }
    if (!String.prototype.includes) {
        String.prototype.includes = function (searchString, position) {
            return this.indexOf(searchString, position) !== -1;
        };
    }
    if (!String.prototype.trim) {
        String.prototype.trim = function () {
            return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, '');
        };
    }

    // Embedded Mapping Tables
    var ANSI_MAP = {
  "\u0bb8\u0bcd\u0bb0\u0bc0": "p",
  "\u0b95\u0bcd\u0bb7\u0bcd": "\u00d5",
  "\u0b95\u0bcd\u0bb7\u0bcc": "\u00d8\u00b3e",
  "\u0b95\u0bcd\u0bb7\u0bcb": "\u00bc\u00b3V",
  "\u0b95\u0bcd\u0bb7\u0bca": "\u00d8\u00b3V",
  "\u0b95\u0bcd\u0bb7\u0bc8": "\u00e7\u00b3",
  "\u0b95\u0bcd\u0bb7\u0bc7": "\u00bc\u00b3",
  "\u0b95\u0bcd\u0bb7\u0bc6": "\u00d8\u00b3",
  "\u0b95\u0bcd\u0bb7\u0bc2": "f",
  "\u0b95\u0bcd\u0bb7\u0bc1": "Y",
  "\u0b95\u0bcd\u0bb7\u0bc0": "\u00c8",
  "\u0b95\u0bcd\u0bb7\u0bbf": "H",
  "\u0b95\u0bcd\u0bb7\u0bbe": "\u00b3V",
  "\u0baf\u0bc6\u0bbe": "\u00d8BV",
  "\u0b95\u0bcd\u0bb7": "\u00b3",
  "\u0bb9\u0bcd": "\u00e3",
  "\u0bb9\u0bcc": "\u00d8\u00c7e",
  "\u0bb9\u0bcb": "\u00bc\u00c7V",
  "\u0bb9\u0bca": "\u00d8\u00c7V",
  "\u0bb9\u0bc8": "\u00e7\u00c7",
  "\u0bb9\u0bc7": "\u00bc\u00c7",
  "\u0bb9\u0bc6": "\u00d8\u00c7",
  "\u0bb9\u0bc2": "\u00da",
  "\u0bb9\u0bc1": "\u00f8",
  "\u0bb9\u0bc0": "\u00ea",
  "\u0bb9\u0bbf": "N",
  "\u0bb9\u0bbe": "\u00c7V",
  "\u0bb8\u0bcd": "\u00fc",
  "\u0bb8\u0bcc": "\u00d8ve",
  "\u0bb8\u0bcb": "\u00bcvV",
  "\u0bb8\u0bca": "\u00d8vV",
  "\u0bb8\u0bc8": "\u00e7v",
  "\u0bb8\u0bc7": "\u00bcv",
  "\u0bb8\u0bc6": "\u00d8v",
  "\u0bb8\u0bc2": "`",
  "\u0bb8\u0bc1": "q",
  "\u0bb8\u0bc0": "\u00a2",
  "\u0bb8\u0bbf": "L",
  "\u0bb8\u0bbe": "vV",
  "\u0bb7\u0bcd": "i",
  "\u0bb7\u0bcc": "\u00d8\u00ade",
  "\u0bb7\u0bcb": "\u00bc\u00adV",
  "\u0bb7\u0bca": "\u00d8\u00adV",
  "\u0bb7\u0bc8": "\u00e7\u00ad",
  "\u0bb7\u0bc7": "\u00bc\u00ad",
  "\u0bb7\u0bc6": "\u00d8\u00ad",
  "\u0bb7\u0bc2": "\u00a3",
  "\u0bb7\u0bc1": "\u00d7",
  "\u0bb7\u0bc0": "\u00a3",
  "\u0bb7\u0bbf": "\u00d7",
  "\u0bb7\u0bbe": "\u00adV",
  "\u0bb5\u0bcd": "\u00cb",
  "\u0bb5\u0bcc": "\u00d8ke",
  "\u0bb5\u0bcb": "\u00bckV",
  "\u0bb5\u0bca": "\u00d8kV",
  "\u0bb5\u0bc8": "\u00e7k",
  "\u0bb5\u0bc7": "\u00bck",
  "\u0bb5\u0bc6": "\u00d8k",
  "\u0bb5\u0bc2": "\u00c6",
  "\u0bb5\u0bc1": "\u00a1",
  "\u0bb5\u0bc0": "T",
  "\u0bb5\u0bbf": "s",
  "\u0bb5\u0bbe": "kV",
  "\u0bb4\u0bcd": "\u00b5",
  "\u0bb4\u0bcc": "\u00d8we",
  "\u0bb4\u0bcb": "\u00bcwV",
  "\u0bb4\u0bca": "\u00d8wV",
  "\u0bb4\u0bc8": "\u00e7w",
  "\u0bb4\u0bc7": "\u00bcw",
  "\u0bb4\u0bc6": "\u00d8w",
  "\u0bb4\u0bc2": "\u00f1",
  "\u0bb4\u0bc1": "\u00bf",
  "\u0bb4\u0bc0": "\u00d1",
  "\u0bb4\u0bbf": "a",
  "\u0bb4\u0bbe": "wV",
  "\u0bb3\u0bcd": "^",
  "\u0bb3\u0bcc": "\u00d8\u00e1e",
  "\u0bb3\u0bcb": "\u00bc\u00e1V",
  "\u0bb3\u0bca": "\u00d8\u00e1V",
  "\u0bb3\u0bc8": "\u00e7\u00e1",
  "\u0bb3\u0bc7": "\u00bc\u00e1",
  "\u0bb3\u0bc6": "\u00d8\u00e1",
  "\u0bb3\u0bc2": "j",
  "\u0bb3\u0bc1": "\u00d3",
  "\u0bb3\u0bc0": "C",
  "\u0bb3\u0bbf": "\u00b9",
  "\u0bb3\u0bbe": "eV",
  "\u0bb2\u0bcd": "_",
  "\u0bb2\u0bcc": "\u00d8\u00e9e",
  "\u0bb2\u0bcb": "\u00bc\u00e9V",
  "\u0bb2\u0bca": "\u00d8\u00e9V",
  "\u0bb2\u0bc8": "\u00e7\u00e9",
  "\u0bb2\u0bc7": "\u00bc\u00e9",
  "\u0bb2\u0bc6": "\u00d8\u00e9",
  "\u0bb2\u0bc2": "\u00d9",
  "\u0bb2\u0bc1": "K",
  "\u0bb2\u0bc0": "\u00dc",
  "\u0bb2\u0bbf": "o",
  "\u0bb2\u0bbe": "\u00e9V",
  "\u0bb1\u0bcd": "u",
  "\u0bb1\u0bcc": "\u00d8\u00c5e",
  "\u0bb1\u0bcb": "\u00bc\u00c5V",
  "\u0bb1\u0bca": "\u00d8\u00c5V",
  "\u0bb1\u0bc8": "\u00e7\u00c5",
  "\u0bb1\u0bc7": "\u00bc\u00c5",
  "\u0bb1\u0bc6": "\u00d8\u00c5",
  "\u0bb1\u0bc2": "G",
  "\u0bb1\u0bc1": "\u00ae",
  "\u0bb1\u0bc0": "S",
  "\u0bb1\u0bbf": "\u00a4",
  "\u0bb1\u0bbe": "\u00c5V",
  "\u0bb0\u0bcd": "\u00ec",
  "\u0bb0\u0bcc": "\u00d8\u00abe",
  "\u0bb0\u0bcb": "\u00bc\u00abV",
  "\u0bb0\u0bca": "\u00d8\u00abV",
  "\u0bb0\u0bc8": "\u00e7\u00ab",
  "\u0bb0\u0bc7": "\u00bc\u00ab",
  "\u0bb0\u0bc6": "\u00d8\u00ab",
  "\u0bb0\u0bc2": "\u00d4",
  "\u0bb0\u0bc1": "\u00f2",
  "\u0bb0\u0bc0": "Z",
  "\u0bb0\u0bbf": "\u00f6",
  "\u0bb0\u0bbe": "\u00abV",
  "\u0baf\u0bcd": "F",
  "\u0baf\u0bcc": "\u00d8Be",
  "\u0baf\u0bcb": "\u00bcBV",
  "\u0baf\u0bca": "\u00d8BV",
  "\u0baf\u0bc8": "\u00e7B",
  "\u0baf\u0bc7": "\u00bcB",
  "\u0baf\u0bc6": "\u00d8B",
  "\u0baf\u0bc2": "R",
  "\u0baf\u0bc1": "\u00a5",
  "\u0baf\u0bc0": "X",
  "\u0baf\u0bbf": "l",
  "\u0baf\u0bbe": "BV",
  "\u0bae\u0bcd": "D",
  "\u0bae\u0bcc": "\u00d8\\\u00e1",
  "\u0bae\u0bcb": "\u00bc\\V",
  "\u0bae\u0bca": "\u00d8\\V",
  "\u0bae\u0bc8": "\u00e7\\\\",
  "\u0bae\u0bc7": "\u00bc\\\\",
  "\u0bae\u0bc6": "\u00d8\\\\",
  "\u0bae\u0bc2": "J",
  "\u0bae\u0bc1": "x",
  "\u0bae\u0bc0": "*",
  "\u0bae\u0bbf": "t",
  "\u0bae\u0bbe": "\\\\V",
  "\u0baa\u0bcd": "\u00a9",
  "\u0baa\u0bcc": "\u00d8\u00c3e",
  "\u0baa\u0bcb": "\u00bc\u00c3V",
  "\u0baa\u0bca": "\u00d8\u00c3V",
  "\u0baa\u0bc8": "\u00e7\u00c3",
  "\u0baa\u0bc7": "\u00bc\u00c3",
  "\u0baa\u0bc6": "\u00d8\u00c3",
  "\u0baa\u0bc2": "\u00af",
  "\u0baa\u0bc1": "A",
  "\u0baa\u0bc0": "\u00ac",
  "\u0baa\u0bbf": "\u00b8",
  "\u0baa\u0bbe": "\u00c3V",
  "\u0ba9\u0bcd": "[",
  "\u0ba9\u0bcc": "\u00d8\u00aae",
  "\u0ba9\u0bcb": "\u00bc\u00aaV",
  "\u0ba9\u0bca": "\u00d8\u00aaV",
  "\u0ba9\u0bc8": "\u00e7\u00aa",
  "\u0ba9\u0bc7": "\u00bc\u00aa",
  "\u0ba9\u0bc6": "\u00d8\u00aa",
  "\u0ba9\u0bc2": "\u00fb",
  "\u0ba9\u0bc1": "\u00d0",
  "\u0ba9\u0bc0": "\u00cc",
  "\u0ba9\u0bbf": "M",
  "\u0ba9\u0bbe": "\u00aaV",
  "\u0ba8\u0bcd": "\u00cd",
  "\u0ba8\u0bcc": "\u00d8\u00e5\u00aa",
  "\u0ba8\u0bcb": "\u00bc\u00e5V",
  "\u0ba8\u0bca": "\u00d8\u00e5V",
  "\u0ba8\u0bc8": "\u00e7\u00e5",
  "\u0ba8\u0bc7": "\u00bc\u00e5",
  "\u0ba8\u0bc6": "\u00d8\u00e5",
  "\u0ba8\u0bc2": "\u00b1",
  "\u0ba8\u0bc1": "O",
  "\u0ba8\u0bc0": "\u00c0",
  "\u0ba8\u0bbf": "W",
  "\u0ba8\u0bbe": "\u00e5V",
  "\u0ba4\u0bcd": "\u00dd",
  "\u0ba4\u0bcc": "\u00d8>e",
  "\u0ba4\u0bcb": "\u00bc>V",
  "\u0ba4\u0bca": "\u00d8>V",
  "\u0ba4\u0bc8": "\u00e7>",
  "\u0ba4\u0bc7": "\u00bc>",
  "\u0ba4\u0bc6": "\u00d8>",
  "\u0ba4\u0bc2": "#",
  "\u0ba4\u0bc1": "m",
  "\u0ba4\u0bc0": "y",
  "\u0ba4\u0bbf": "]",
  "\u0ba4\u0bbe": ">V",
  "\u0ba3\u0bcd": "\u00f5",
  "\u0ba3\u0bcc": "\u00d8\u00f0e",
  "\u0ba3\u0bcb": "\u00bc\u00f0V",
  "\u0ba3\u0bca": "\u00d8\u00f0V",
  "\u0ba3\u0bc8": "\u00e7\u00f0",
  "\u0ba3\u0bc7": "\u00bc\u00f0",
  "\u0ba3\u0bc6": "\u00d8\u00f0",
  "\u0ba3\u0bc2": "I",
  "\u0ba3\u0bc1": "b",
  "\u0ba3\u0bc0": "\u00a7",
  "\u0ba3\u0bbf": "\u00e8",
  "\u0ba3\u0bbe": "\u00f0V",
  "\u0b9f\u0bcd": "\u00e2",
  "\u0b9f\u0bcc": "\u00d8\u00a6e",
  "\u0b9f\u0bcb": "\u00bc\u00a6V",
  "\u0b9f\u0bca": "\u00d8\u00a6V",
  "\u0b9f\u0bc8": "\u00e7\u00a6",
  "\u0b9f\u0bc7": "\u00bc\u00a6",
  "\u0b9f\u0bc6": "\u00d8\u00a6",
  "\u0b9f\u0bc2": "\u00f9",
  "\u0b9f\u0bc1": "|",
  "\u0b9f\u0bc0": "\u00cf",
  "\u0b9f\u0bbf": "\u00bd",
  "\u0b9f\u0bbe": "\u00a6V",
  "\u0b9e\u0bcd": "\u00de",
  "\u0b9e\u0bcc": "\u00d8Qe",
  "\u0b9e\u0bcb": "\u00bcQV",
  "\u0b9e\u0bca": "\u00d8QV",
  "\u0b9e\u0bc8": "\u00e7Q",
  "\u0b9e\u0bc7": "\u00bcQ",
  "\u0b9e\u0bc6": "\u00d8Q",
  "\u0b9e\u0bc2": "Q",
  "\u0b9e\u0bc1": "Q",
  "\u0b9e\u0bc0": "Q",
  "\u0b9e\u0bbf": "Q",
  "\u0b9e\u0bbe": "QV",
  "\u0b9c\u0bcd": "\u00eb",
  "\u0b9c\u0bcc": "\u00d8\u00dbe",
  "\u0b9c\u0bcb": "\u00bc\u00dbV",
  "\u0b9c\u0bca": "\u00d8\u00dbV",
  "\u0b9c\u0bc8": "\u00e7\u00db",
  "\u0b9c\u0bc7": "\u00bc\u00db",
  "\u0b9c\u0bc6": "\u00d8\u00db",
  "\u0b9c\u0bc2": "\u00c9",
  "\u0b9c\u0bc1": "h",
  "\u0b9c\u0bc0": "\u00fd",
  "\u0b9c\u0bbf": "\u00f7",
  "\u0b9c\u0bbe": "\u00dbV",
  "\u0b9a\u0bcd": "\u00df",
  "\u0b9a\u0bcc": "\u00d8\u00c4e",
  "\u0b9a\u0bcb": "\u00bc\u00c4V",
  "\u0b9a\u0bca": "\u00d8\u00c4V",
  "\u0b9a\u0bc8": "\u00e7\u00c4",
  "\u0b9a\u0bc7": "\u00bc\u00c4",
  "\u0b9a\u0bc6": "\u00d8\u00c4",
  "\u0b9a\u0bc2": "\u00f3",
  "\u0b9a\u0bc1": "\u00b7",
  "\u0b9a\u0bc0": "\u00e6",
  "\u0b9a\u0bbf": "E",
  "\u0b9a\u0bbe": "\u00c4V",
  "\u0b99\u0bcd": "\u00ba",
  "\u0b99\u0bcc": "\u00d8\u00f4e",
  "\u0b99\u0bcb": "\u00bc\u00f4V",
  "\u0b99\u0bca": "\u00d8\u00f4V",
  "\u0b99\u0bc8": "\u00e7\u00f4",
  "\u0b99\u0bc7": "\u00bc\u00f4",
  "\u0b99\u0bc6": "\u00d8\u00f4",
  "\u0b99\u0bc2": "\u00f4",
  "\u0b99\u0bc1": "\u00f4",
  "\u0b99\u0bc0": "\u00f4",
  "\u0b99\u0bbf": "\u00f4",
  "\u0b99\u0bbe": "\u00f4V",
  "\u0b95\u0bcd": "\u00c2",
  "\u0b95\u0bcc": "\u00d8\u00efe",
  "\u0b95\u0bcb": "\u00bc\u00efV",
  "\u0b95\u0bca": "\u00d8\u00efV",
  "\u0b95\u0bc8": "\u00e7\u00ef",
  "\u0b95\u0bc7": "\u00bc\u00ef",
  "\u0b95\u0bc6": "\u00d8\u00ef",
  "\u0b95\u0bc2": "\u00ed",
  "\u0b95\u0bc1": "z",
  "\u0b95\u0bc0": "\u00ff",
  "\u0b95\u0bbf": "\u00fe",
  "\u0b95\u0bbe": "\u00efV",
  "\\\\": "'",
  "\u0bb9": "\u00c7",
  "\u0bb8": "v",
  "\u0bb7": "\u00ad",
  "\u0bb5": "k",
  "\u0bb4": "w",
  "\u0bb3": "\u00e1",
  "\u0bb2": "\u00e9",
  "\u0bb1": "\u00c5",
  "\u0bb0": "\u00ab",
  "\u0baf": "B",
  "\u0bae": "\\\\",
  "\u0baa": "\u00c3",
  "\u0ba9": "\u00aa",
  "\u0ba8": "\u00e5",
  "\u0ba4": ">",
  "\u0ba3": "\u00f0",
  "\u0b9f": "\u00a6",
  "\u0b9e": "Q",
  "\u0b9c": "\u00db",
  "\u0b9a": "\u00c4",
  "\u0b99": "\u00f4",
  "\u0b95": "\u00ef",
  "\u0b94": "\u00c1",
  "\u0b93": "{",
  "\u0b92": "\u00ce",
  "\u0b90": "n",
  "\u0b8f": "\u00b0",
  "\u0b8e": "\u00a8",
  "\u0b8a": "\u00bb",
  "\u0b89": "c",
  "\u0b88": "~",
  "\u0b87": "\u00d6",
  "\u0b86": "g",
  "\u0b85": "\u00b6",
  "\u0b83": "\u00e0",
  "?": "?",
  "=": "=",
  ";": ";",
  ":": ":",
  "/": "/",
  ".": ".",
  "-": "`",
  ",": ",",
  "+": "+",
  ")": ")",
  "(": "(",
  "&": "&",
  "%": "%",
  "!": "!"
};
    var ANSI_REV = {
  "\u00e7\\\\": "\u0bae\u0bc8",
  "\u00d8\u00f4e": "\u0b99\u0bcc",
  "\u00d8\u00f4V": "\u0b99\u0bca",
  "\u00d8\u00f0e": "\u0ba3\u0bcc",
  "\u00d8\u00f0V": "\u0ba3\u0bca",
  "\u00d8\u00efe": "\u0b95\u0bcc",
  "\u00d8\u00efV": "\u0b95\u0bca",
  "\u00d8\u00e9e": "\u0bb2\u0bcc",
  "\u00d8\u00e9V": "\u0bb2\u0bca",
  "\u00d8\u00e5\u00aa": "\u0ba8\u0bcc",
  "\u00d8\u00e5V": "\u0ba8\u0bca",
  "\u00d8\u00e1e": "\u0bb3\u0bcc",
  "\u00d8\u00e1V": "\u0bb3\u0bca",
  "\u00d8\u00dbe": "\u0b9c\u0bcc",
  "\u00d8\u00dbV": "\u0b9c\u0bca",
  "\u00d8\u00c7e": "\u0bb9\u0bcc",
  "\u00d8\u00c7V": "\u0bb9\u0bca",
  "\u00d8\u00c5e": "\u0bb1\u0bcc",
  "\u00d8\u00c5V": "\u0bb1\u0bca",
  "\u00d8\u00c4e": "\u0b9a\u0bcc",
  "\u00d8\u00c4V": "\u0b9a\u0bca",
  "\u00d8\u00c3e": "\u0baa\u0bcc",
  "\u00d8\u00c3V": "\u0baa\u0bca",
  "\u00d8\u00b3e": "\u0b95\u0bcd\u0bb7\u0bcc",
  "\u00d8\u00b3V": "\u0b95\u0bcd\u0bb7\u0bca",
  "\u00d8\u00ade": "\u0bb7\u0bcc",
  "\u00d8\u00adV": "\u0bb7\u0bca",
  "\u00d8\u00abe": "\u0bb0\u0bcc",
  "\u00d8\u00abV": "\u0bb0\u0bca",
  "\u00d8\u00aae": "\u0ba9\u0bcc",
  "\u00d8\u00aaV": "\u0ba9\u0bca",
  "\u00d8\u00a6e": "\u0b9f\u0bcc",
  "\u00d8\u00a6V": "\u0b9f\u0bca",
  "\u00d8we": "\u0bb4\u0bcc",
  "\u00d8wV": "\u0bb4\u0bca",
  "\u00d8ve": "\u0bb8\u0bcc",
  "\u00d8vV": "\u0bb8\u0bca",
  "\u00d8ke": "\u0bb5\u0bcc",
  "\u00d8kV": "\u0bb5\u0bca",
  "\u00d8\\\u00e1": "\u0bae\u0bcc",
  "\u00d8\\\\": "\u0bae\u0bc6",
  "\u00d8\\V": "\u0bae\u0bca",
  "\u00d8Qe": "\u0b9e\u0bcc",
  "\u00d8QV": "\u0b9e\u0bca",
  "\u00d8Be": "\u0baf\u0bcc",
  "\u00d8BV": "\u0baf\u0bc6\u0bbe",
  "\u00d8>e": "\u0ba4\u0bcc",
  "\u00d8>V": "\u0ba4\u0bca",
  "\u00bc\u00f4V": "\u0b99\u0bcb",
  "\u00bc\u00f0V": "\u0ba3\u0bcb",
  "\u00bc\u00efV": "\u0b95\u0bcb",
  "\u00bc\u00e9V": "\u0bb2\u0bcb",
  "\u00bc\u00e5V": "\u0ba8\u0bcb",
  "\u00bc\u00e1V": "\u0bb3\u0bcb",
  "\u00bc\u00dbV": "\u0b9c\u0bcb",
  "\u00bc\u00c7V": "\u0bb9\u0bcb",
  "\u00bc\u00c5V": "\u0bb1\u0bcb",
  "\u00bc\u00c4V": "\u0b9a\u0bcb",
  "\u00bc\u00c3V": "\u0baa\u0bcb",
  "\u00bc\u00b3V": "\u0b95\u0bcd\u0bb7\u0bcb",
  "\u00bc\u00adV": "\u0bb7\u0bcb",
  "\u00bc\u00abV": "\u0bb0\u0bcb",
  "\u00bc\u00aaV": "\u0ba9\u0bcb",
  "\u00bc\u00a6V": "\u0b9f\u0bcb",
  "\u00bcwV": "\u0bb4\u0bcb",
  "\u00bcvV": "\u0bb8\u0bcb",
  "\u00bckV": "\u0bb5\u0bcb",
  "\u00bc\\\\": "\u0bae\u0bc7",
  "\u00bc\\V": "\u0bae\u0bcb",
  "\u00bcQV": "\u0b9e\u0bcb",
  "\u00bcBV": "\u0baf\u0bcb",
  "\u00bc>V": "\u0ba4\u0bcb",
  "\\\\V": "\u0bae\u0bbe",
  "\u00f4V": "\u0b99\u0bbe",
  "\u00f0V": "\u0ba3\u0bbe",
  "\u00efV": "\u0b95\u0bbe",
  "\u00e9V": "\u0bb2\u0bbe",
  "\u00e7\u00f4": "\u0b99\u0bc8",
  "\u00e7\u00f0": "\u0ba3\u0bc8",
  "\u00e7\u00ef": "\u0b95\u0bc8",
  "\u00e7\u00e9": "\u0bb2\u0bc8",
  "\u00e7\u00e5": "\u0ba8\u0bc8",
  "\u00e7\u00e1": "\u0bb3\u0bc8",
  "\u00e7\u00db": "\u0b9c\u0bc8",
  "\u00e7\u00c7": "\u0bb9\u0bc8",
  "\u00e7\u00c5": "\u0bb1\u0bc8",
  "\u00e7\u00c4": "\u0b9a\u0bc8",
  "\u00e7\u00c3": "\u0baa\u0bc8",
  "\u00e7\u00b3": "\u0b95\u0bcd\u0bb7\u0bc8",
  "\u00e7\u00ad": "\u0bb7\u0bc8",
  "\u00e7\u00ab": "\u0bb0\u0bc8",
  "\u00e7\u00aa": "\u0ba9\u0bc8",
  "\u00e7\u00a6": "\u0b9f\u0bc8",
  "\u00e7w": "\u0bb4\u0bc8",
  "\u00e7v": "\u0bb8\u0bc8",
  "\u00e7k": "\u0bb5\u0bc8",
  "\u00e7Q": "\u0b9e\u0bc8",
  "\u00e7B": "\u0baf\u0bc8",
  "\u00e7>": "\u0ba4\u0bc8",
  "\u00e5V": "\u0ba8\u0bbe",
  "\u00dbV": "\u0b9c\u0bbe",
  "\u00d8\u00f4": "\u0b99\u0bc6",
  "\u00d8\u00f0": "\u0ba3\u0bc6",
  "\u00d8\u00ef": "\u0b95\u0bc6",
  "\u00d8\u00e9": "\u0bb2\u0bc6",
  "\u00d8\u00e5": "\u0ba8\u0bc6",
  "\u00d8\u00e1": "\u0bb3\u0bc6",
  "\u00d8\u00db": "\u0b9c\u0bc6",
  "\u00d8\u00c7": "\u0bb9\u0bc6",
  "\u00d8\u00c5": "\u0bb1\u0bc6",
  "\u00d8\u00c4": "\u0b9a\u0bc6",
  "\u00d8\u00c3": "\u0baa\u0bc6",
  "\u00d8\u00b3": "\u0b95\u0bcd\u0bb7\u0bc6",
  "\u00d8\u00ad": "\u0bb7\u0bc6",
  "\u00d8\u00ab": "\u0bb0\u0bc6",
  "\u00d8\u00aa": "\u0ba9\u0bc6",
  "\u00d8\u00a6": "\u0b9f\u0bc6",
  "\u00d8w": "\u0bb4\u0bc6",
  "\u00d8v": "\u0bb8\u0bc6",
  "\u00d8k": "\u0bb5\u0bc6",
  "\u00d8Q": "\u0b9e\u0bc6",
  "\u00d8B": "\u0baf\u0bc6",
  "\u00d8>": "\u0ba4\u0bc6",
  "\u00c7V": "\u0bb9\u0bbe",
  "\u00c5V": "\u0bb1\u0bbe",
  "\u00c4V": "\u0b9a\u0bbe",
  "\u00c3V": "\u0baa\u0bbe",
  "\u00bc\u00f4": "\u0b99\u0bc7",
  "\u00bc\u00f0": "\u0ba3\u0bc7",
  "\u00bc\u00ef": "\u0b95\u0bc7",
  "\u00bc\u00e9": "\u0bb2\u0bc7",
  "\u00bc\u00e5": "\u0ba8\u0bc7",
  "\u00bc\u00e1": "\u0bb3\u0bc7",
  "\u00bc\u00db": "\u0b9c\u0bc7",
  "\u00bc\u00c7": "\u0bb9\u0bc7",
  "\u00bc\u00c5": "\u0bb1\u0bc7",
  "\u00bc\u00c4": "\u0b9a\u0bc7",
  "\u00bc\u00c3": "\u0baa\u0bc7",
  "\u00bc\u00b3": "\u0b95\u0bcd\u0bb7\u0bc7",
  "\u00bc\u00ad": "\u0bb7\u0bc7",
  "\u00bc\u00ab": "\u0bb0\u0bc7",
  "\u00bc\u00aa": "\u0ba9\u0bc7",
  "\u00bc\u00a6": "\u0b9f\u0bc7",
  "\u00bcw": "\u0bb4\u0bc7",
  "\u00bcv": "\u0bb8\u0bc7",
  "\u00bck": "\u0bb5\u0bc7",
  "\u00bcQ": "\u0b9e\u0bc7",
  "\u00bcB": "\u0baf\u0bc7",
  "\u00bc>": "\u0ba4\u0bc7",
  "\u00b3V": "\u0b95\u0bcd\u0bb7\u0bbe",
  "\u00adV": "\u0bb7\u0bbe",
  "\u00abV": "\u0bb0\u0bbe",
  "\u00aaV": "\u0ba9\u0bbe",
  "\u00a6V": "\u0b9f\u0bbe",
  "wV": "\u0bb4\u0bbe",
  "vV": "\u0bb8\u0bbe",
  "kV": "\u0bb5\u0bbe",
  "eV": "\u0bb3\u0bbe",
  "\\\\": "\u0bae",
  "QV": "\u0b9e\u0bbe",
  "BV": "\u0baf\u0bbe",
  ">V": "\u0ba4\u0bbe",
  "\u00ff": "\u0b95\u0bc0",
  "\u00fe": "\u0b95\u0bbf",
  "\u00fd": "\u0b9c\u0bc0",
  "\u00fc": "\u0bb8\u0bcd",
  "\u00fb": "\u0ba9\u0bc2",
  "\u00f9": "\u0b9f\u0bc2",
  "\u00f8": "\u0bb9\u0bc1",
  "\u00f7": "\u0b9c\u0bbf",
  "\u00f6": "\u0bb0\u0bbf",
  "\u00f5": "\u0ba3\u0bcd",
  "\u00f4": "\u0b99\u0bc2",
  "\u00f3": "\u0b9a\u0bc2",
  "\u00f2": "\u0bb0\u0bc1",
  "\u00f1": "\u0bb4\u0bc2",
  "\u00f0": "\u0ba3",
  "\u00ef": "\u0b95",
  "\u00ed": "\u0b95\u0bc2",
  "\u00ec": "\u0bb0\u0bcd",
  "\u00eb": "\u0b9c\u0bcd",
  "\u00ea": "\u0bb9\u0bc0",
  "\u00e9": "\u0bb2",
  "\u00e8": "\u0ba3\u0bbf",
  "\u00e6": "\u0b9a\u0bc0",
  "\u00e5": "\u0ba8",
  "\u00e3": "\u0bb9\u0bcd",
  "\u00e2": "\u0b9f\u0bcd",
  "\u00e1": "\u0bb3",
  "\u00e0": "\u0b83",
  "\u00df": "\u0b9a\u0bcd",
  "\u00de": "\u0b9e\u0bcd",
  "\u00dd": "\u0ba4\u0bcd",
  "\u00dc": "\u0bb2\u0bc0",
  "\u00db": "\u0b9c",
  "\u00da": "\u0bb9\u0bc2",
  "\u00d9": "\u0bb2\u0bc2",
  "\u00d7": "\u0bb7\u0bc1",
  "\u00d6": "\u0b87",
  "\u00d5": "\u0b95\u0bcd\u0bb7\u0bcd",
  "\u00d4": "\u0bb0\u0bc2",
  "\u00d3": "\u0bb3\u0bc1",
  "\u00d1": "\u0bb4\u0bc0",
  "\u00d0": "\u0ba9\u0bc1",
  "\u00cf": "\u0b9f\u0bc0",
  "\u00ce": "\u0b92",
  "\u00cd": "\u0ba8\u0bcd",
  "\u00cc": "\u0ba9\u0bc0",
  "\u00cb": "\u0bb5\u0bcd",
  "\u00c9": "\u0b9c\u0bc2",
  "\u00c8": "\u0b95\u0bcd\u0bb7\u0bc0",
  "\u00c7": "\u0bb9",
  "\u00c6": "\u0bb5\u0bc2",
  "\u00c5": "\u0bb1",
  "\u00c4": "\u0b9a",
  "\u00c3": "\u0baa",
  "\u00c2": "\u0b95\u0bcd",
  "\u00c1": "\u0b94",
  "\u00c0": "\u0ba8\u0bc0",
  "\u00bf": "\u0bb4\u0bc1",
  "\u00bd": "\u0b9f\u0bbf",
  "\u00bb": "\u0b8a",
  "\u00ba": "\u0b99\u0bcd",
  "\u00b9": "\u0bb3\u0bbf",
  "\u00b8": "\u0baa\u0bbf",
  "\u00b7": "\u0b9a\u0bc1",
  "\u00b6": "\u0b85",
  "\u00b5": "\u0bb4\u0bcd",
  "\u00b3": "\u0b95\u0bcd\u0bb7",
  "\u00b1": "\u0ba8\u0bc2",
  "\u00b0": "\u0b8f",
  "\u00af": "\u0baa\u0bc2",
  "\u00ae": "\u0bb1\u0bc1",
  "\u00ad": "\u0bb7",
  "\u00ac": "\u0baa\u0bc0",
  "\u00ab": "\u0bb0",
  "\u00aa": "\u0ba9",
  "\u00a9": "\u0baa\u0bcd",
  "\u00a8": "\u0b8e",
  "\u00a7": "\u0ba3\u0bc0",
  "\u00a6": "\u0b9f",
  "\u00a5": "\u0baf\u0bc1",
  "\u00a4": "\u0bb1\u0bbf",
  "\u00a3": "\u0bb7\u0bc2",
  "\u00a2": "\u0bb8\u0bc0",
  "\u00a1": "\u0bb5\u0bc1",
  "~": "\u0b88",
  "|": "\u0b9f\u0bc1",
  "{": "\u0b93",
  "z": "\u0b95\u0bc1",
  "y": "\u0ba4\u0bc0",
  "x": "\u0bae\u0bc1",
  "w": "\u0bb4",
  "v": "\u0bb8",
  "u": "\u0bb1\u0bcd",
  "t": "\u0bae\u0bbf",
  "s": "\u0bb5\u0bbf",
  "q": "\u0bb8\u0bc1",
  "p": "\u0bb8\u0bcd\u0bb0\u0bc0",
  "o": "\u0bb2\u0bbf",
  "n": "\u0b90",
  "m": "\u0ba4\u0bc1",
  "l": "\u0baf\u0bbf",
  "k": "\u0bb5",
  "j": "\u0bb3\u0bc2",
  "i": "\u0bb7\u0bcd",
  "h": "\u0b9c\u0bc1",
  "g": "\u0b86",
  "f": "\u0b95\u0bcd\u0bb7\u0bc2",
  "c": "\u0b89",
  "b": "\u0ba3\u0bc1",
  "a": "\u0bb4\u0bbf",
  "`": "\u0bb8\u0bc2",
  "_": "\u0bb2\u0bcd",
  "^": "\u0bb3\u0bcd",
  "]": "\u0ba4\u0bbf",
  "[": "\u0ba9\u0bcd",
  "Z": "\u0bb0\u0bc0",
  "Y": "\u0b95\u0bcd\u0bb7\u0bc1",
  "X": "\u0baf\u0bc0",
  "W": "\u0ba8\u0bbf",
  "T": "\u0bb5\u0bc0",
  "S": "\u0bb1\u0bc0",
  "R": "\u0baf\u0bc2",
  "Q": "\u0b9e\u0bc2",
  "O": "\u0ba8\u0bc1",
  "N": "\u0bb9\u0bbf",
  "M": "\u0ba9\u0bbf",
  "L": "\u0bb8\u0bbf",
  "K": "\u0bb2\u0bc1",
  "J": "\u0bae\u0bc2",
  "I": "\u0ba3\u0bc2",
  "H": "\u0b95\u0bcd\u0bb7\u0bbf",
  "G": "\u0bb1\u0bc2",
  "F": "\u0baf\u0bcd",
  "E": "\u0b9a\u0bbf",
  "D": "\u0bae\u0bcd",
  "C": "\u0bb3\u0bc0",
  "B": "\u0baf",
  "A": "\u0baa\u0bc1",
  "?": "?",
  ">": "\u0ba4",
  "=": "=",
  ";": ";",
  ":": ":",
  "/": "/",
  ".": ".",
  ",": ",",
  "+": "+",
  "*": "\u0bae\u0bc0",
  ")": ")",
  "(": "(",
  "'": "\\\\",
  "&": "&",
  "%": "%",
  "#": "\u0ba4\u0bc2",
  "!": "!"
};
    var TANGLISH_DICT = {
  "arakattalai": "\u0b85\u0bb1\u0b95\u0bcd\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "arakatallai": "\u0b85\u0bb1\u0b95\u0bcd\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "arakatalai": "\u0b85\u0bb1\u0b95\u0bcd\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "arrakattalai": "\u0b85\u0bb1\u0b95\u0bcd\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "arrakatallai": "\u0b85\u0bb1\u0b95\u0bcd\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "kattalai": "\u0b95\u0b9f\u0bcd\u0b9f\u0bb3\u0bc8",
  "sangam": "\u0b9a\u0b99\u0bcd\u0b95\u0bae\u0bcd",
  "kazhagam": "\u0b95\u0bb4\u0b95\u0bae\u0bcd",
  "iyakkam": "\u0b87\u0baf\u0b95\u0bcd\u0b95\u0bae\u0bcd",
  "kuzhu": "\u0b95\u0bc1\u0bb4\u0bc1",
  "sabai": "\u0b9a\u0baa\u0bc8",
  "mandram": "\u0bae\u0ba9\u0bcd\u0bb1\u0bae\u0bcd",
  "peravai": "\u0baa\u0bc7\u0bb0\u0bb5\u0bc8",
  "maanaadu": "\u0bae\u0bbe\u0ba8\u0bbe\u0b9f\u0bc1",
  "manadu": "\u0bae\u0bbe\u0ba8\u0bbe\u0b9f\u0bc1",
  "arangam": "\u0b85\u0bb0\u0b99\u0bcd\u0b95\u0bae\u0bcd",
  "nilayam": "\u0ba8\u0bbf\u0bb2\u0bc8\u0baf\u0bae\u0bcd",
  "koodam": "\u0b95\u0bc2\u0b9f\u0bae\u0bcd",
  "thalaivar": "\u0ba4\u0bb2\u0bc8\u0bb5\u0bb0\u0bcd",
  "thalaivargal": "\u0ba4\u0bb2\u0bc8\u0bb5\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
  "thalaigal": "\u0ba4\u0bb2\u0bc8\u0b95\u0bb3\u0bcd",
  "thalai": "\u0ba4\u0bb2\u0bc8",
  "ravanan": "\u0bb0\u0bbe\u0bb5\u0ba3\u0ba9\u0bcd",
  "ravana": "\u0bb0\u0bbe\u0bb5\u0ba3",
  "raavanan": "\u0bb0\u0bbe\u0bb5\u0ba3\u0ba9\u0bcd",
  "raavana": "\u0bb0\u0bbe\u0bb5\u0ba3",
  "dasamukhan": "\u0ba4\u0b9a\u0bae\u0bc1\u0b95\u0ba9\u0bcd",
  "valam": "\u0bb5\u0bb3\u0bae\u0bcd",
  "arivippu": "\u0b85\u0bb1\u0bbf\u0bb5\u0bbf\u0baa\u0bcd\u0baa\u0bc1",
  "thodarpu": "\u0ba4\u0bca\u0b9f\u0bb0\u0bcd\u0baa\u0bc1",
  "alaipesi": "\u0b85\u0bb2\u0bc8\u0baa\u0bc7\u0b9a\u0bbf",
  "mugaavari": "\u0bae\u0bc1\u0b95\u0bb5\u0bb0\u0bbf",
  "inaiyam": "\u0b87\u0ba3\u0bc8\u0baf\u0bae\u0bcd",
  "vanakkam": "\u0bb5\u0ba3\u0b95\u0bcd\u0b95\u0bae\u0bcd",
  "vanakam": "\u0bb5\u0ba3\u0b95\u0bcd\u0b95\u0bae\u0bcd",
  "nalvaravu": "\u0ba8\u0bb2\u0bcd\u0bb5\u0bb0\u0bb5\u0bc1",
  "varuga": "\u0bb5\u0bb0\u0bc1\u0b95",
  "vaazhthukkal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vaazhthukal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vaazhthugal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bb3\u0bcd",
  "vaalthukkal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vaaltthukkal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vaalthukal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vaalthugal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bb3\u0bcd",
  "vazhthukkal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vazhthukal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bcd\u0b95\u0bb3\u0bcd",
  "vazhthugal": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1\u0b95\u0bb3\u0bcd",
  "vaazhthu": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1",
  "vaalthu": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1",
  "vazhthu": "\u0bb5\u0bbe\u0bb4\u0bcd\u0ba4\u0bcd\u0ba4\u0bc1",
  "vaazhga": "\u0bb5\u0bbe\u0bb4\u0bcd\u0b95",
  "vaalga": "\u0bb5\u0bbe\u0bb4\u0bcd\u0b95",
  "vazhga": "\u0bb5\u0bbe\u0bb4\u0bcd\u0b95",
  "valga": "\u0bb5\u0bbe\u0bb4\u0bcd\u0b95",
  "vetri": "\u0bb5\u0bc6\u0bb1\u0bcd\u0bb1\u0bbf",
  "nandri": "\u0ba8\u0ba9\u0bcd\u0bb1\u0bbf",
  "nanri": "\u0ba8\u0ba9\u0bcd\u0bb1\u0bbf",
  "romba": "\u0bb0\u0bca\u0bae\u0bcd\u0baa",
  "migavum": "\u0bae\u0bbf\u0b95\u0bb5\u0bc1\u0bae\u0bcd",
  "iniya": "\u0b87\u0ba9\u0bbf\u0baf",
  "nalla": "\u0ba8\u0bb2\u0bcd\u0bb2",
  "subham": "\u0b9a\u0bc1\u0baa\u0bae\u0bcd",
  "subha": "\u0b9a\u0bc1\u0baa",
  "mangalam": "\u0bae\u0b99\u0bcd\u0b95\u0bb3\u0bae\u0bcd",
  "arivu": "\u0b85\u0bb1\u0bbf\u0bb5\u0bc1",
  "valamudan": "\u0bb5\u0bb3\u0bae\u0bc1\u0b9f\u0ba9\u0bcd",
  "magizhchi": "\u0bae\u0b95\u0bbf\u0bb4\u0bcd\u0b9a\u0bcd\u0b9a\u0bbf",
  "magilchi": "\u0bae\u0b95\u0bbf\u0bb4\u0bcd\u0b9a\u0bcd\u0b9a\u0bbf",
  "makizhchi": "\u0bae\u0b95\u0bbf\u0bb4\u0bcd\u0b9a\u0bcd\u0b9a\u0bbf",
  "makilchi": "\u0bae\u0b95\u0bbf\u0bb4\u0bcd\u0b9a\u0bcd\u0b9a\u0bbf",
  "anbudan": "\u0b85\u0ba9\u0bcd\u0baa\u0bc1\u0b9f\u0ba9\u0bcd",
  "neram": "\u0ba8\u0bc7\u0bb0\u0bae\u0bcd",
  "naal": "\u0ba8\u0bbe\u0bb3\u0bcd",
  "varudam": "\u0bb5\u0bb0\u0bc1\u0b9f\u0bae\u0bcd",
  "aandu": "\u0b86\u0ba3\u0bcd\u0b9f\u0bc1",
  "sudhish": "\u0b9a\u0bc1\u0ba4\u0bbf\u0bb7\u0bcd",
  "sudheesh": "\u0b9a\u0bc1\u0ba4\u0bc0\u0bb7\u0bcd",
  "kaanthan": "\u0b95\u0bbe\u0ba8\u0bcd\u0ba4\u0ba9\u0bcd",
  "kanthan": "\u0b95\u0bbe\u0ba8\u0bcd\u0ba4\u0ba9\u0bcd",
  "suthesh": "\u0b9a\u0bc1\u0ba4\u0bc7\u0bb7\u0bcd",
  "suresh": "\u0b9a\u0bc1\u0bb0\u0bc7\u0bb7\u0bcd",
  "ramesh": "\u0bb0\u0bae\u0bc7\u0bb7\u0bcd",
  "rajesh": "\u0bb0\u0bbe\u0b9c\u0bc7\u0bb7\u0bcd",
  "ganesh": "\u0b95\u0ba3\u0bc7\u0bb7\u0bcd",
  "vignesh": "\u0bb5\u0bbf\u0b95\u0bcd\u0ba9\u0bc7\u0bb7\u0bcd",
  "dinesh": "\u0ba4\u0bbf\u0ba9\u0bc7\u0bb7\u0bcd",
  "mahesh": "\u0bae\u0b95\u0bc7\u0bb7\u0bcd",
  "sathish": "\u0b9a\u0ba4\u0bc0\u0bb7\u0bcd",
  "satheesh": "\u0b9a\u0ba4\u0bc0\u0bb7\u0bcd",
  "naveen": "\u0ba8\u0bb5\u0bc0\u0ba9\u0bcd",
  "praveen": "\u0baa\u0bbf\u0bb0\u0bb5\u0bc0\u0ba9\u0bcd",
  "ashok": "\u0b85\u0b9a\u0bcb\u0b95\u0bcd",
  "vijay": "\u0bb5\u0bbf\u0b9c\u0baf\u0bcd",
  "ajith": "\u0b85\u0b9c\u0bbf\u0ba4\u0bcd",
  "surya": "\u0b9a\u0bc2\u0bb0\u0bcd\u0baf\u0bbe",
  "karthik": "\u0b95\u0bbe\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bbf\u0b95\u0bcd",
  "karthi": "\u0b95\u0bbe\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bbf",
  "sivakarthikeyan": "\u0b9a\u0bbf\u0bb5\u0b95\u0bbe\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bbf\u0b95\u0bc7\u0baf\u0ba9\u0bcd",
  "muhurtham": "\u0bae\u0bc1\u0b95\u0bc2\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bae\u0bcd",
  "muhoortham": "\u0bae\u0bc1\u0b95\u0bc2\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bae\u0bcd",
  "thirumanam": "\u0ba4\u0bbf\u0bb0\u0bc1\u0bae\u0ba3\u0bae\u0bcd",
  "kalyanam": "\u0b95\u0bb2\u0bcd\u0baf\u0bbe\u0ba3\u0bae\u0bcd",
  "pathirikai": "\u0baa\u0ba4\u0bcd\u0ba4\u0bbf\u0bb0\u0bbf\u0b95\u0bc8",
  "azhaippithazh": "\u0b85\u0bb4\u0bc8\u0baa\u0bcd\u0baa\u0bbf\u0ba4\u0bb4\u0bcd",
  "alaipithazh": "\u0b85\u0bb4\u0bc8\u0baa\u0bcd\u0baa\u0bbf\u0ba4\u0bb4\u0bcd",
  "alaipithal": "\u0b85\u0bb4\u0bc8\u0baa\u0bcd\u0baa\u0bbf\u0ba4\u0bb4\u0bcd",
  "illam": "\u0b87\u0bb2\u0bcd\u0bb2\u0bae\u0bcd",
  "aalayam": "\u0b86\u0bb2\u0baf\u0bae\u0bcd",
  "kovil": "\u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd",
  "koyil": "\u0b95\u0bcb\u0baf\u0bbf\u0bb2\u0bcd",
  "vizha": "\u0bb5\u0bbf\u0bb4\u0bbe",
  "ninaivugal": "\u0ba8\u0bbf\u0ba9\u0bc8\u0bb5\u0bc1\u0b95\u0bb3\u0bcd",
  "piranthanaal": "\u0baa\u0bbf\u0bb1\u0ba8\u0bcd\u0ba4\u0ba8\u0bbe\u0bb3\u0bcd",
  "manapenn": "\u0bae\u0ba3\u0baa\u0bcd\u0baa\u0bc6\u0ba3\u0bcd",
  "manamagan": "\u0bae\u0ba3\u0bae\u0b95\u0ba9\u0bcd",
  "manamagal": "\u0bae\u0ba3\u0bae\u0b95\u0bb3\u0bcd",
  "aaseervatham": "\u0b86\u0b9a\u0bc0\u0bb0\u0bcd\u0bb5\u0bbe\u0ba4\u0bae\u0bcd",
  "sri": "\u0bb8\u0bcd\u0bb0\u0bc0",
  "shree": "\u0bb8\u0bcd\u0bb0\u0bc0",
  "shri": "\u0bb8\u0bcd\u0bb0\u0bc0",
  "sree": "\u0bb8\u0bcd\u0bb0\u0bc0",
  "shrimathi": "\u0bb8\u0bcd\u0bb0\u0bc0\u0bae\u0ba4\u0bbf",
  "srimathi": "\u0bb8\u0bcd\u0bb0\u0bc0\u0bae\u0ba4\u0bbf",
  "thiru": "\u0ba4\u0bbf\u0bb0\u0bc1",
  "thirumathi": "\u0ba4\u0bbf\u0bb0\u0bc1\u0bae\u0ba4\u0bbf",
  "selvan": "\u0b9a\u0bc6\u0bb2\u0bcd\u0bb5\u0ba9\u0bcd",
  "selvi": "\u0b9a\u0bc6\u0bb2\u0bcd\u0bb5\u0bbf",
  "muthu": "\u0bae\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1",
  "kumar": "\u0b95\u0bc1\u0bae\u0bbe\u0bb0\u0bcd",
  "raja": "\u0bb0\u0bbe\u0b9c\u0bbe",
  "devi": "\u0ba4\u0bc7\u0bb5\u0bbf",
  "ramajayam": "\u0bb0\u0bbe\u0bae\u0b9c\u0bc6\u0baf\u0bae\u0bcd",
  "muthalvar": "\u0bae\u0bc1\u0ba4\u0bb2\u0bcd\u0bb5\u0bb0\u0bcd",
  "mudhalvar": "\u0bae\u0bc1\u0ba4\u0bb2\u0bcd\u0bb5\u0bb0\u0bcd",
  "arignar": "\u0b85\u0bb1\u0bbf\u0b9e\u0bb0\u0bcd",
  "arignan": "\u0b85\u0bb1\u0bbf\u0b9e\u0ba9\u0bcd",
  "kavignar": "\u0b95\u0bb5\u0bbf\u0b9e\u0bb0\u0bcd",
  "doctor": "\u0b9f\u0bbe\u0b95\u0bcd\u0b9f\u0bb0\u0bcd",
  "amma": "\u0b85\u0bae\u0bcd\u0bae\u0bbe",
  "appa": "\u0b85\u0baa\u0bcd\u0baa\u0bbe",
  "anna": "\u0b85\u0ba3\u0bcd\u0ba3\u0bbe",
  "thambi": "\u0ba4\u0bae\u0bcd\u0baa\u0bbf",
  "akka": "\u0b85\u0b95\u0bcd\u0b95\u0bbe",
  "thangai": "\u0ba4\u0b99\u0bcd\u0b95\u0bc8",
  "thaatha": "\u0ba4\u0bbe\u0ba4\u0bcd\u0ba4\u0bbe",
  "paatti": "\u0baa\u0bbe\u0b9f\u0bcd\u0b9f\u0bbf",
  "magan": "\u0bae\u0b95\u0ba9\u0bcd",
  "magal": "\u0bae\u0b95\u0bb3\u0bcd",
  "nanba": "\u0ba8\u0ba3\u0bcd\u0baa\u0bbe",
  "nanban": "\u0ba8\u0ba3\u0bcd\u0baa\u0ba9\u0bcd",
  "nanbargal": "\u0ba8\u0ba3\u0bcd\u0baa\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
  "natpu": "\u0ba8\u0b9f\u0bcd\u0baa\u0bc1",
  "anbu": "\u0b85\u0ba9\u0bcd\u0baa\u0bc1",
  "kadhal": "\u0b95\u0bbe\u0ba4\u0bb2\u0bcd",
  "kaadhal": "\u0b95\u0bbe\u0ba4\u0bb2\u0bcd",
  "paasam": "\u0baa\u0bbe\u0b9a\u0bae\u0bcd",
  "uyir": "\u0b89\u0baf\u0bbf\u0bb0\u0bcd",
  "idhayam": "\u0b87\u0ba4\u0baf\u0bae\u0bcd",
  "thamizh": "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd",
  "tamil": "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd",
  "tamizh": "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd",
  "senthamizh": "\u0b9a\u0bc6\u0ba8\u0bcd\u0ba4\u0bae\u0bbf\u0bb4\u0bcd",
  "sentamil": "\u0b9a\u0bc6\u0ba8\u0bcd\u0ba4\u0bae\u0bbf\u0bb4\u0bcd",
  "tamilnadu": "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd\u0ba8\u0bbe\u0b9f\u0bc1",
  "thamizhnadu": "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd\u0ba8\u0bbe\u0b9f\u0bc1",
  "bharatham": "\u0baa\u0bbe\u0bb0\u0ba4\u0bae\u0bcd",
  "india": "\u0b87\u0ba8\u0bcd\u0ba4\u0bbf\u0baf\u0bbe",
  "chennai": "\u0b9a\u0bc6\u0ba9\u0bcd\u0ba9\u0bc8",
  "madurai": "\u0bae\u0ba4\u0bc1\u0bb0\u0bc8",
  "coimbatore": "\u0b95\u0bcb\u0baf\u0bae\u0bcd\u0baa\u0bc1\u0ba4\u0bcd\u0ba4\u0bc2\u0bb0\u0bcd",
  "kovai": "\u0b95\u0bcb\u0bb5\u0bc8",
  "trichy": "\u0ba4\u0bbf\u0bb0\u0bc1\u0b9a\u0bcd\u0b9a\u0bbf",
  "thiruchi": "\u0ba4\u0bbf\u0bb0\u0bc1\u0b9a\u0bcd\u0b9a\u0bbf",
  "nellai": "\u0ba8\u0bc6\u0bb2\u0bcd\u0bb2\u0bc8",
  "thirunelveli": "\u0ba4\u0bbf\u0bb0\u0bc1\u0ba8\u0bc6\u0bb2\u0bcd\u0bb5\u0bc7\u0bb2\u0bbf",
  "salem": "\u0b9a\u0bc7\u0bb2\u0bae\u0bcd",
  "erode": "\u0b88\u0bb0\u0bcb\u0b9f\u0bc1",
  "thanjavur": "\u0ba4\u0b9e\u0bcd\u0b9a\u0bbe\u0bb5\u0bc2\u0bb0\u0bcd",
  "vellore": "\u0bb5\u0bc7\u0bb2\u0bc2\u0bb0\u0bcd",
  "kaalai": "\u0b95\u0bbe\u0bb2\u0bc8",
  "maalai": "\u0bae\u0bbe\u0bb2\u0bc8",
  "iravu": "\u0b87\u0bb0\u0bb5\u0bc1",
  "mathiyam": "\u0bae\u0ba4\u0bbf\u0baf\u0bae\u0bcd",
  "pagal": "\u0baa\u0b95\u0bb2\u0bcd",
  "thingal": "\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd",
  "sevvaai": "\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd",
  "budhan": "\u0baa\u0bc1\u0ba4\u0ba9\u0bcd",
  "viyazhan": "\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd",
  "velli": "\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf",
  "sani": "\u0b9a\u0ba9\u0bbf",
  "gnaayiru": "\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1",
  "neengal": "\u0ba8\u0bc0\u0b99\u0bcd\u0b95\u0bb3\u0bcd",
  "ungal": "\u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd",
  "enaku": "\u0b8e\u0ba9\u0b95\u0bcd\u0b95\u0bc1",
  "enakku": "\u0b8e\u0ba9\u0b95\u0bcd\u0b95\u0bc1",
  "unakku": "\u0b89\u0ba9\u0b95\u0bcd\u0b95\u0bc1",
  "unadhu": "\u0b89\u0ba9\u0ba4\u0bc1",
  "enadhu": "\u0b8e\u0ba9\u0ba4\u0bc1",
  "namma": "\u0ba8\u0bae\u0bcd\u0bae",
  "namadhu": "\u0ba8\u0bae\u0ba4\u0bc1",
  "avargal": "\u0b85\u0bb5\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
  "ivargal": "\u0b87\u0bb5\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
  "yaaru": "\u0baf\u0bbe\u0bb0\u0bc1",
  "eppadi": "\u0b8e\u0baa\u0bcd\u0baa\u0b9f\u0bbf",
  "enge": "\u0b8e\u0b99\u0bcd\u0b95\u0bc7",
  "eppo": "\u0b8e\u0baa\u0bcd\u0baa\u0bcb",
  "aam": "\u0b86\u0bae\u0bcd",
  "illai": "\u0b87\u0bb2\u0bcd\u0bb2\u0bc8",
  "vendum": "\u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd",
  "vendam": "\u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd",
  "irukku": "\u0b87\u0bb0\u0bc1\u0b95\u0bcd\u0b95\u0bc1",
  "irukkeenga": "\u0b87\u0bb0\u0bc1\u0b95\u0bcd\u0b95\u0bc0\u0b99\u0bcd\u0b95",
  "irukirirkal": "\u0b87\u0bb0\u0bc1\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bc0\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
  "sari": "\u0b9a\u0bb0\u0bbf",
  "thappu": "\u0ba4\u0baa\u0bcd\u0baa\u0bc1"
};
    var PHONETIC_CONSONANTS = [
  [
    "shree",
    "\u0bb8\u0bcd\u0bb0\u0bc0"
  ],
  [
    "sree",
    "\u0bb8\u0bcd\u0bb0\u0bc0"
  ],
  [
    "shri",
    "\u0bb8\u0bcd\u0bb0\u0bc0"
  ],
  [
    "sri",
    "\u0bb8\u0bcd\u0bb0\u0bc0"
  ],
  [
    "ksh",
    "\u0b95\u0bcd\u0bb7"
  ],
  [
    "nth",
    "\u0ba8\u0bcd\u0ba4"
  ],
  [
    "ndh",
    "\u0ba8\u0bcd\u0ba4"
  ],
  [
    "nd",
    "\u0ba3\u0bcd\u0b9f"
  ],
  [
    "nt",
    "\u0ba9\u0bcd\u0b9f"
  ],
  [
    "ng",
    "\u0b99\u0bcd\u0b95"
  ],
  [
    "nj",
    "\u0b9e\u0bcd\u0b9a"
  ],
  [
    "gn",
    "\u0b9e"
  ],
  [
    "thth",
    "\u0ba4\u0bcd\u0ba4"
  ],
  [
    "tth",
    "\u0ba4\u0bcd\u0ba4"
  ],
  [
    "chch",
    "\u0b9a\u0bcd\u0b9a"
  ],
  [
    "cch",
    "\u0b9a\u0bcd\u0b9a"
  ],
  [
    "kk",
    "\u0b95\u0bcd\u0b95"
  ],
  [
    "pp",
    "\u0baa\u0bcd\u0baa"
  ],
  [
    "mm",
    "\u0bae\u0bcd\u0bae"
  ],
  [
    "ll",
    "\u0bb2\u0bcd\u0bb2"
  ],
  [
    "LL",
    "\u0bb3\u0bcd\u0bb3"
  ],
  [
    "rr",
    "\u0bb1\u0bcd\u0bb1"
  ],
  [
    "tt",
    "\u0b9f\u0bcd\u0b9f"
  ],
  [
    "nn",
    "\u0ba9\u0bcd\u0ba9"
  ],
  [
    "NN",
    "\u0ba3\u0bcd\u0ba3"
  ],
  [
    "th",
    "\u0ba4"
  ],
  [
    "dh",
    "\u0ba4"
  ],
  [
    "zh",
    "\u0bb4"
  ],
  [
    "ch",
    "\u0b9a"
  ],
  [
    "sh",
    "\u0bb7"
  ],
  [
    "k",
    "\u0b95"
  ],
  [
    "g",
    "\u0b95"
  ],
  [
    "s",
    "\u0b9a"
  ],
  [
    "j",
    "\u0b9c"
  ],
  [
    "t",
    "\u0b9f"
  ],
  [
    "d",
    "\u0b9f"
  ],
  [
    "T",
    "\u0b9f"
  ],
  [
    "N",
    "\u0ba3"
  ],
  [
    "n",
    "\u0ba8"
  ],
  [
    "p",
    "\u0baa"
  ],
  [
    "b",
    "\u0baa"
  ],
  [
    "m",
    "\u0bae"
  ],
  [
    "y",
    "\u0baf"
  ],
  [
    "r",
    "\u0bb0"
  ],
  [
    "R",
    "\u0bb1"
  ],
  [
    "l",
    "\u0bb2"
  ],
  [
    "L",
    "\u0bb3"
  ],
  [
    "z",
    "\u0bb4"
  ],
  [
    "v",
    "\u0bb5"
  ],
  [
    "w",
    "\u0bb5"
  ],
  [
    "h",
    "\u0bb9"
  ],
  [
    "S",
    "\u0bb8"
  ]
];
    var VOWEL_RULES = [
  [
    "aa",
    "\u0bbe",
    "\u0b86"
  ],
  [
    "A",
    "\u0bbe",
    "\u0b86"
  ],
  [
    "ii",
    "\u0bc0",
    "\u0b88"
  ],
  [
    "ee",
    "\u0bc0",
    "\u0b88"
  ],
  [
    "I",
    "\u0bc0",
    "\u0b88"
  ],
  [
    "i",
    "\u0bbf",
    "\u0b87"
  ],
  [
    "uu",
    "\u0bc2",
    "\u0b8a"
  ],
  [
    "oo",
    "\u0bc2",
    "\u0b8a"
  ],
  [
    "U",
    "\u0bc2",
    "\u0b8a"
  ],
  [
    "u",
    "\u0bc1",
    "\u0b89"
  ],
  [
    "ae",
    "\u0bc7",
    "\u0b8f"
  ],
  [
    "E",
    "\u0bc7",
    "\u0b8f"
  ],
  [
    "e",
    "\u0bc6",
    "\u0b8e"
  ],
  [
    "ai",
    "\u0bc8",
    "\u0b90"
  ],
  [
    "oa",
    "\u0bcb",
    "\u0b93"
  ],
  [
    "O",
    "\u0bcb",
    "\u0b93"
  ],
  [
    "o",
    "\u0bca",
    "\u0b92"
  ],
  [
    "au",
    "\u0bcc",
    "\u0b94"
  ],
  [
    "ou",
    "\u0bcc",
    "\u0b94"
  ],
  [
    "ow",
    "\u0bcc",
    "\u0b94"
  ],
  [
    "a",
    "",
    "\u0b85"
  ]
];

    // Auto-heals UTF-8 text mistakenly decoded as Latin-1/CP1252 (e.g. à®¤à®®à®¿à®´ -> தமிழ்)
    function decodeUtf8Mojibake(str) {
        if (!str) return "";
        if (str.indexOf("\u00E0\u00AE") !== -1 || str.indexOf("\u00E0\u00AF") !== -1 || str.indexOf("à®") !== -1 || str.indexOf("à¯") !== -1) {
            try {
                var bytes = [];
                for (var i = 0; i < str.length; i++) {
                    bytes.push(str.charCodeAt(i) & 0xFF);
                }
                var out = "";
                var idx = 0;
                while (idx < bytes.length) {
                    var b1 = bytes[idx++];
                    if (b1 < 0x80) {
                        out += String.fromCharCode(b1);
                    } else if ((b1 >> 5) === 0x06) {
                        var b2 = bytes[idx++];
                        out += String.fromCharCode(((b1 & 0x1F) << 6) | (b2 & 0x3F));
                    } else if ((b1 >> 4) === 0x0E) {
                        var b2 = bytes[idx++];
                        var b3 = bytes[idx++];
                        out += String.fromCharCode(((b1 & 0x0F) << 12) | ((b2 & 0x3F) << 6) | (b3 & 0x3F));
                    } else {
                        out += String.fromCharCode(b1);
                    }
                }
                return out;
            } catch (e) {
                return str;
            }
        }
        return str;
    }

    function normalizeTamilUnicode(text) {
        if (!text) return "";
        text = decodeUtf8Mojibake(text);
        text = text.replace(/\u0BC6\u0BBE/g, "\u0BCA");
        text = text.replace(/\u0BC7\u0BBE/g, "\u0BCB");
        text = text.replace(/\u0BC6\u0BB3/g, "\u0BCC");
        text = text.replace(/\u0BB6\u0BCD\u0BB0\u0BC0/g, "\u0BB8\u0BCD\u0BB0\u0BC0");
        return text;
    }

    function replaceWithMap(text, mapObj) {
        if (!text) return "";
        var keys = [];
        for (var k in mapObj) {
            if (mapObj.hasOwnProperty(k)) {
                keys.push(k);
            }
        }
        keys.sort(function (a, b) { return b.length - a.length; });

        var placeholders = [];
        var result = text;

        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];
            var val = mapObj[key];
            if (result.indexOf(key) !== -1) {
                var ph = "\u0001" + i + "\u0002";
                placeholders.push({ ph: ph, val: val });
                result = result.split(key).join(ph);
            }
        }

        for (var j = 0; j < placeholders.length; j++) {
            result = result.split(placeholders[j].ph).join(placeholders[j].val);
        }

        return result;
    }

    function unicodeToSentamil(text) {
        if (!text) return "";
        var norm = normalizeTamilUnicode(text);
        return replaceWithMap(norm, ANSI_MAP);
    }

    function sentamilToUnicode(text) {
        if (!text) return "";
        text = decodeUtf8Mojibake(text);
        return replaceWithMap(text, ANSI_REV);
    }

    // Phonetic word transliteration with option controls
    function transliterateWordPhonetic(w, opt) {
        if (!w) return "";
        opt = opt || {};
        var res = "";
        var i = 0;
        var wlen = w.length;
        while (i < wlen) {
            var charCode = w.charCodeAt(i);
            var isLetter = (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);
            if (!isLetter) {
                res += w.charAt(i);
                i++;
                continue;
            }
            var sub = w.substring(i);
            var subLow = sub.toLowerCase();
            var matched = false;

            for (var c = 0; c < PHONETIC_CONSONANTS.length; c++) {
                var cPat = PHONETIC_CONSONANTS[c][0];
                var cBase = PHONETIC_CONSONANTS[c][1];
                if (subLow.indexOf(cPat) === 0) {
                    i += cPat.length;
                    matched = true;
                    var actualBase = cBase;
                    if (cPat === 'n') {
                        if (opt.nMode === '3suzhi') {
                            actualBase = "\u0BA3"; // ண
                        } else if (opt.nMode === 'dhan') {
                            actualBase = "\u0BA8"; // ந
                        } else {
                            if (i - cPat.length === 0) {
                                actualBase = "\u0BA8"; // ந
                            } else if (subLow.substring(cPat.length).indexOf('th') === 0 || subLow.substring(cPat.length).indexOf('d') === 0) {
                                actualBase = "\u0BA8\u0BCD"; // ந்
                            } else {
                                actualBase = "\u0BA9"; // ன
                            }
                        }
                    } else if (cPat === 'r') {
                        if (opt.rMode === 'periya') {
                            actualBase = "ற";
                        }
                    } else if (cPat === 'l') {
                        if (opt.lMode === 'periya') {
                            actualBase = "ள";
                        } else if (opt.lMode === 'zha') {
                            actualBase = "ழ";
                        }
                    } else if (cPat === 'll') {
                        if (opt.lMode === 'periya') {
                            actualBase = "ள்ள";
                        }
                    }

                    var vMatched = false;
                    for (var v = 0; v < VOWEL_RULES.length; v++) {
                        var vPat = VOWEL_RULES[v][0];
                        var vSign = VOWEL_RULES[v][1];
                        if (w.substring(i).toLowerCase().indexOf(vPat) === 0) {
                            i += vPat.length;
                            res += actualBase + vSign;
                            vMatched = true;
                            break;
                        }
                    }
                    if (!vMatched) {
                        if (actualBase === "\u0BB8\u0BCD\u0BB0\u0BC0") {
                            res += actualBase;
                        } else if (actualBase.length > 0 && actualBase.charAt(actualBase.length - 1) === "\u0BCD") {
                            res += actualBase;
                        } else {
                            res += actualBase + "\u0BCD";
                        }
                    }
                    break;
                }
            }
            if (matched) continue;

            for (var iv = 0; iv < VOWEL_RULES.length; iv++) {
                var ivPat = VOWEL_RULES[iv][0];
                var ivInd = VOWEL_RULES[iv][2];
                if (subLow.indexOf(ivPat) === 0) {
                    res += ivInd;
                    i += ivPat.length;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                res += w.charAt(i);
                i++;
            }
        }
        return res;
    }

    function transliterateToken(token) {
        if (!token) return "";
        var m = token.match(/^([^a-zA-Z]*)([a-zA-Z]+)([^a-zA-Z]*)$/);
        if (!m) return token;
        var prefix = m[1];
        var core = m[2];
        var suffix = m[3];
        var lower = core.toLowerCase();
        
        // 1. Direct dictionary match
        if (TANGLISH_DICT.hasOwnProperty(lower)) {
            return prefix + TANGLISH_DICT[lower] + suffix;
        }

        // 2. Plural suffix match (-gal / -kal -> -கள்)
        if (lower.length > 4 && (lower.slice(-3) === 'gal' || lower.slice(-3) === 'kal')) {
            var isK = (lower.slice(-3) === 'kal');
            var stem = lower.slice(0, -3);
            var stemTamil = TANGLISH_DICT.hasOwnProperty(stem) ? TANGLISH_DICT[stem] : transliterateWordPhonetic(stem);
            return prefix + stemTamil + "கள்" + suffix;
        }

        var tamilWord = transliterateWordPhonetic(core);
        return prefix + tamilWord + suffix;
    }

    function tanglishToTamil(text) {
        if (!text) return "";
        var tokens = text.split(/(\s+)/);
        var result = [];
        for (var i = 0; i < tokens.length; i++) {
            result.push(transliterateToken(tokens[i]));
        }
        return result.join("");
    }

    function getTanglishSuggestions(rawWord) {
        if (!rawWord || !rawWord.length) return [];
        var w = rawWord.toLowerCase();
        var suggestions = [];
        var seen = {};

        function addSug(unicode) {
            if (!unicode || seen[unicode]) return;
            seen[unicode] = true;
            var sr = unicodeToSentamil(unicode);
            suggestions.push({
                unicode: unicode,
                sr: sr
            });
        }

        // 1. Direct dictionary match
        if (TANGLISH_DICT.hasOwnProperty(w)) {
            addSug(TANGLISH_DICT[w]);
            if (w === "sudhish") addSug("சுதீஷ்");
            if (w === "sathish") addSug("சதீஷ்");
            if (w === "arakattalai" || w === "arakatallai") addSug("அரக்கட்டளை");
        }

        // 2. Plural stem match
        if (w.length > 4 && (w.slice(-3) === 'gal' || w.slice(-3) === 'kal')) {
            var stem = w.slice(0, -3);
            var isK = (w.slice(-3) === 'kal');
            var suffixEnding = isK ? "க்கள்" : "கள்";

            var stemTamil = TANGLISH_DICT.hasOwnProperty(stem) ? TANGLISH_DICT[stem] : transliterateWordPhonetic(stem);
            addSug(stemTamil + "கள்");
            addSug(stemTamil + "க்கள்");

            // Vary only the stem, keeping the plural ending intact
            addSug(transliterateWordPhonetic(stem, { lMode: 'zha' }) + suffixEnding);
            addSug(transliterateWordPhonetic(stem, { lMode: 'periya' }) + suffixEnding);
            addSug(transliterateWordPhonetic(stem, { rMode: 'periya' }) + suffixEnding);
            addSug(transliterateWordPhonetic(stem, { nMode: '3suzhi' }) + suffixEnding);
        } else {
            // 3. Phonetic standard
            addSug(transliterateWordPhonetic(rawWord));

            // 4. Phonetic with Periya Ra (ற)
            addSug(transliterateWordPhonetic(rawWord, { rMode: 'periya' }));

            // 5. Phonetic with Periya La (ள)
            addSug(transliterateWordPhonetic(rawWord, { lMode: 'periya' }));

            // 6. Phonetic with Zha (ழ)
            addSug(transliterateWordPhonetic(rawWord, { lMode: 'zha' }));

            // 7. Phonetic with 3-suzhi Na (ண)
            addSug(transliterateWordPhonetic(rawWord, { nMode: '3suzhi' }));
        }

        // 8. Dictionary prefix matches
        for (var k in TANGLISH_DICT) {
            if (TANGLISH_DICT.hasOwnProperty(k)) {
                if (k.indexOf(w) === 0 && k !== w) {
                    addSug(TANGLISH_DICT[k]);
                    if (suggestions.length >= 8) break;
                }
            }
        }

        return suggestions.slice(0, 8);
    }

    function copyToClipboard(text) {
        try {
            if ($.os.indexOf("Windows") !== -1) {
                var tempFile = new File(Folder.temp + "/temp_clip.txt");
                tempFile.encoding = "UTF-8";
                tempFile.open("w");
                tempFile.write(text);
                tempFile.close();
                app.system('cmd.exe /c chcp 65001 >nul & clip < "' + tempFile.fsName + '"');
                tempFile.remove();
                return true;
            } else {
                var cleanText = text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
                app.system('osascript -e "set the clipboard to \\"' + cleanText + '\\""');
                return true;
            }
        } catch (e) {
            return false;
        }
    }

    function getActiveTextLayer() {
        if (app.documents.length === 0) return null;
        var doc = app.activeDocument;
        if (!doc.activeLayer) return null;
        if (doc.activeLayer.kind === LayerKind.TEXT) {
            return doc.activeLayer;
        }
        return null;
    }

    function getAllTextLayers(container) {
        var list = [];
        for (var i = 0; i < container.layers.length; i++) {
            var l = container.layers[i];
            if (l.kind === LayerKind.TEXT) {
                list.push(l);
            } else if (l.typename === "LayerSet") {
                list = list.concat(getAllTextLayers(l));
            }
        }
        return list;
    }

    // Create ScriptUI Window (Comfortable 580px width)
    var win = new Window("dialog", "Sen-Tamil Converter by Nexus Path Studios");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];
    win.spacing = 6;
    win.margins = 12;

    // Compact Logo Banner Header (Width 220px, Height 41px)
    var logoPath = "C:/Users/sudhi/.gemini/antigravity-ide/scratch/photoshop-sentamil-converter-plugin/LOGO.png";
    var logoFile = new File(logoPath);
    if (!logoFile.exists) {
        logoFile = new File(new File($.fileName).parent + "/LOGO.png");
    }
    if (logoFile.exists) {
        var grpLogo = win.add("group");
        grpLogo.alignment = ["center", "top"];
        grpLogo.margins = [0, 2, 0, 4];
        try {
            var imgLogo = grpLogo.add("image", [0, 0, 220, 41], logoFile);
            imgLogo.alignment = ["center", "center"];
        } catch (imgErr) {}
    }

    // Mode Selection Panel
    var pnlHeader = win.add("panel", undefined, "Mode & Options - Nexus Path Studios");
    pnlHeader.orientation = "column";
    pnlHeader.alignChildren = ["fill", "top"];
    pnlHeader.spacing = 4;

    var grpModes = pnlHeader.add("group");
    grpModes.alignment = ["fill", "center"];
    var rbTanglish = grpModes.add("radiobutton", undefined, "Thanglish -> Tamil & SR");
    var rbUniToSen = grpModes.add("radiobutton", undefined, "Unicode -> SR");
    var rbSenToUni = grpModes.add("radiobutton", undefined, "SR -> Unicode");
    rbTanglish.value = true;

    var grpFontRow = pnlHeader.add("group");
    grpFontRow.alignment = ["fill", "center"];
    grpFontRow.add("statictext", undefined, "Target Font:");
    var txtFont = grpFontRow.add("edittext", undefined, "SR-Tamil");
    txtFont.characters = 12;
    var chkPreviewFont = grpFontRow.add("checkbox", undefined, "Preview with SR-Tamil font");
    chkPreviewFont.value = true;

    // Input Group
    var pnlInput = win.add("panel", undefined, "Thanglish Input (Type in English, e.g. 'vanakkam nanba, thamizh vaazhga')");
    pnlInput.orientation = "column";
    pnlInput.alignChildren = ["fill", "top"];
    pnlInput.spacing = 4;

    var defaultTanglishText = "ராவண thalaigal arakatallai";
    var txtInput = pnlInput.add("edittext", [0, 0, 550, 60], defaultTanglishText, { multiline: true, wantReturn: true });

    try {
        txtInput.graphics.font = ScriptUI.newFont("Arial", "Regular", 14);
    } catch (fErr1) {}

    var grpInputBtns = pnlInput.add("group");
    grpInputBtns.alignment = ["fill", "top"];
    var btnGetFromLayer = grpInputBtns.add("button", undefined, "Get from Layer");
    var btnClearInput = grpInputBtns.add("button", undefined, "Clear");

    // Middle Panel: Tamil Unicode Translation & Word Suggestions (Shown in Thanglish Mode)
    var pnlThanglish = win.add("panel", undefined, "Tamil Unicode Translation & Suggestions");
    pnlThanglish.orientation = "column";
    pnlThanglish.alignChildren = ["fill", "top"];
    pnlThanglish.spacing = 4;

    var txtTamilUni = pnlThanglish.add("edittext", [0, 0, 550, 42], "", { multiline: true, wantReturn: true, readonly: false });
    try {
        txtTamilUni.graphics.font = ScriptUI.newFont("Nirmala UI", "Regular", 14);
    } catch (e) {}

    // Multi-row Suggestions Grid (Guarantees ALL buttons are 100% visible and never cut off)
    var pnlSugGrid = pnlThanglish.add("group");
    pnlSugGrid.orientation = "column";
    pnlSugGrid.alignment = ["fill", "top"];
    pnlSugGrid.spacing = 3;

    // Suggestions Header row
    var grpSugHeader = pnlSugGrid.add("group");
    grpSugHeader.alignment = ["fill", "top"];
    var lblSugTitle = grpSugHeader.add("statictext", undefined, "Word Suggestions (Click to pick):");
    var lblSugPreview = grpSugHeader.add("statictext", undefined, "");
    try {
        lblSugPreview.graphics.foregroundColor = win.graphics.newPen(win.graphics.PenType.SOLID_COLOR, [0.3, 0.75, 1, 1], 1);
    } catch (e) {}

    // Row 1: 3 Buttons
    var grpSugRow1 = pnlSugGrid.add("group");
    grpSugRow1.alignment = ["fill", "top"];
    grpSugRow1.spacing = 8;
    var btnSug0 = grpSugRow1.add("button", [0, 0, 175, 26], "-");
    var btnSug1 = grpSugRow1.add("button", [0, 0, 175, 26], "-");
    var btnSug2 = grpSugRow1.add("button", [0, 0, 175, 26], "-");

    // Row 2: 3 Buttons
    var grpSugRow2 = pnlSugGrid.add("group");
    grpSugRow2.alignment = ["fill", "top"];
    grpSugRow2.spacing = 8;
    var btnSug3 = grpSugRow2.add("button", [0, 0, 175, 26], "-");
    var btnSug4 = grpSugRow2.add("button", [0, 0, 175, 26], "-");
    var btnSug5 = grpSugRow2.add("button", [0, 0, 175, 26], "-");

    btnSug0.visible = false;
    btnSug1.visible = false;
    btnSug2.visible = false;
    btnSug3.visible = false;
    btnSug4.visible = false;
    btnSug5.visible = false;

    var grpThanglishBtns = pnlThanglish.add("group");
    grpThanglishBtns.alignment = ["fill", "top"];
    var btnCopyTamilUni = grpThanglishBtns.add("button", undefined, "Copy Tamil Unicode");

    // Output Group
    var pnlOutput = win.add("panel", undefined, "Sentamil (SR Font) Output");
    pnlOutput.orientation = "column";
    pnlOutput.alignChildren = ["fill", "top"];
    pnlOutput.spacing = 4;

    var txtOutput = pnlOutput.add("edittext", [0, 0, 550, 60], "", { multiline: true, wantReturn: true, readonly: false });

    // Helper tip regarding All-Caps
    var lblCapsTip = pnlOutput.add("statictext", undefined, "Tip: Keep Photoshop Character Panel 'All Caps' (TT) OFF for SR fonts (case-sensitive).");
    try {
        lblCapsTip.graphics.foregroundColor = win.graphics.newPen(win.graphics.PenType.SOLID_COLOR, [0.4, 0.7, 0.95, 1], 1);
    } catch (e) {}

    var grpOutputBtns = pnlOutput.add("group");
    grpOutputBtns.alignment = ["fill", "top"];
    var btnCopy = grpOutputBtns.add("button", undefined, "Copy Sentamil (SR)");
    var btnApplyToLayer = grpOutputBtns.add("button", undefined, "Apply to Active Layer");
    var btnBatchAll = grpOutputBtns.add("button", undefined, "Batch Convert All Layers");

    // Bottom close button
    var grpBottom = win.add("group");
    grpBottom.alignment = ["right", "top"];
    var btnClose = grpBottom.add("button", undefined, "Close");

    // Current word suggestion cache
    var currentSuggestions = [];

    function updateSuggestionButtons(word) {
        if (!rbTanglish.value || !word) {
            btnSug0.visible = false;
            btnSug1.visible = false;
            btnSug2.visible = false;
            btnSug3.visible = false;
            btnSug4.visible = false;
            btnSug5.visible = false;
            lblSugPreview.text = "";
            return;
        }
        currentSuggestions = getTanglishSuggestions(word);
        var btnList = [btnSug0, btnSug1, btnSug2, btnSug3, btnSug4, btnSug5];
        for (var i = 0; i < btnList.length; i++) {
            if (i < currentSuggestions.length) {
                var s = currentSuggestions[i];
                // Show clean, uncluttered Tamil Unicode word on button
                btnList[i].text = (i + 1) + ". " + s.unicode;
                btnList[i].visible = true;
            } else {
                btnList[i].visible = false;
            }
        }
        if (currentSuggestions.length > 0) {
            lblSugPreview.text = "Selected SR: [" + currentSuggestions[0].sr + "]";
        } else {
            lblSugPreview.text = "";
        }
    }

    function pickSuggestion(idx) {
        if (idx >= currentSuggestions.length) return;
        var chosen = currentSuggestions[idx].unicode;
        var src = txtInput.text;
        var tokens = src.split(/(\s+)/);
        for (var i = tokens.length - 1; i >= 0; i--) {
            if (tokens[i].match(/[a-zA-Z]/)) {
                tokens[i] = chosen;
                break;
            }
        }
        txtInput.text = tokens.join("");
        performConversion();
    }

    btnSug0.onClick = function () { pickSuggestion(0); };
    btnSug1.onClick = function () { pickSuggestion(1); };
    btnSug2.onClick = function () { pickSuggestion(2); };
    btnSug3.onClick = function () { pickSuggestion(3); };
    btnSug4.onClick = function () { pickSuggestion(4); };
    btnSug5.onClick = function () { pickSuggestion(5); };

    function updateDisplayFonts() {
        var fontName = txtFont.text || "SR-Tamil";
        if (rbTanglish.value) {
            pnlInput.text = "Thanglish Input (Type in English, e.g. 'vanakkam nanba, thamizh vaazhga')";
            pnlOutput.text = "Sentamil (SR Font) Output";
            pnlThanglish.visible = true;
            chkPreviewFont.visible = true;
            btnCopy.text = "Copy Sentamil (SR)";

            try {
                txtInput.graphics.font = ScriptUI.newFont("Arial", "Regular", 14);
            } catch (e) {}

            if (chkPreviewFont.value) {
                try {
                    txtOutput.graphics.font = ScriptUI.newFont(fontName, "Regular", 16);
                } catch (e) {
                    try {
                        txtOutput.graphics.font = ScriptUI.newFont("SR-Tamil", "Regular", 16);
                    } catch (e2) {}
                }
            } else {
                try {
                    txtOutput.graphics.font = ScriptUI.newFont("Courier New", "Regular", 13);
                } catch (e) {}
            }
        } else if (rbUniToSen.value) {
            pnlInput.text = "Unicode Input";
            pnlOutput.text = "Sentamil (SR Font) Output";
            pnlThanglish.visible = false;
            chkPreviewFont.visible = true;
            btnCopy.text = "Copy Sentamil (SR)";

            try {
                txtInput.graphics.font = ScriptUI.newFont("Nirmala UI", "Regular", 14);
            } catch (e) {}

            if (chkPreviewFont.value) {
                try {
                    txtOutput.graphics.font = ScriptUI.newFont(fontName, "Regular", 16);
                } catch (e) {
                    try {
                        txtOutput.graphics.font = ScriptUI.newFont("SR-Tamil", "Regular", 16);
                    } catch (e2) {}
                }
            } else {
                try {
                    txtOutput.graphics.font = ScriptUI.newFont("Courier New", "Regular", 13);
                } catch (e) {}
            }
        } else {
            pnlInput.text = "Sentamil Input";
            pnlOutput.text = "Unicode Output";
            pnlThanglish.visible = false;
            chkPreviewFont.visible = false;
            btnCopy.text = "Copy Unicode";

            if (chkPreviewFont.value) {
                try {
                    txtInput.graphics.font = ScriptUI.newFont(fontName, "Regular", 16);
                } catch (e) {}
            }
            try {
                txtOutput.graphics.font = ScriptUI.newFont("Nirmala UI", "Regular", 14);
            } catch (e) {}
        }
        win.layout.layout(true);
    }

    function performConversion() {
        var src = txtInput.text;
        if (!src) {
            txtOutput.text = "";
            txtTamilUni.text = "";
            updateSuggestionButtons("");
            return;
        }

        if (rbTanglish.value) {
            var tamilUni = tanglishToTamil(src);
            txtTamilUni.text = tamilUni;
            txtOutput.text = unicodeToSentamil(tamilUni);

            var clean = src.replace(/[^a-zA-Z\s]/g, " ");
            var parts = clean.split(/\s+/);
            var lastWord = "";
            for (var p = parts.length - 1; p >= 0; p--) {
                if (parts[p].length > 0) {
                    lastWord = parts[p];
                    break;
                }
            }
            updateSuggestionButtons(lastWord);
        } else if (rbUniToSen.value) {
            src = decodeUtf8Mojibake(src);
            txtOutput.text = unicodeToSentamil(src);
        } else {
            src = decodeUtf8Mojibake(src);
            txtOutput.text = sentamilToUnicode(src);
        }
    }

    rbUniToSen.onClick = function () {
        updateDisplayFonts();
        performConversion();
    };
    rbSenToUni.onClick = function () {
        updateDisplayFonts();
        performConversion();
    };
    rbTanglish.onClick = function () {
        updateDisplayFonts();
        performConversion();
    };

    chkPreviewFont.onClick = function () {
        updateDisplayFonts();
    };

    txtFont.onChanging = function () {
        updateDisplayFonts();
    };

    txtInput.onChanging = function () {
        performConversion();
    };

    btnClearInput.onClick = function () {
        txtInput.text = "";
        txtOutput.text = "";
        txtTamilUni.text = "";
        updateSuggestionButtons("");
    };

    btnGetFromLayer.onClick = function () {
        var layer = getActiveTextLayer();
        if (!layer) {
            alert("Please select a text layer in Photoshop first!");
            return;
        }
        var layerText = layer.textItem.contents;
        txtInput.text = decodeUtf8Mojibake(layerText);
        performConversion();
    };

    btnCopyTamilUni.onClick = function () {
        if (!txtTamilUni.text) {
            alert("No Tamil Unicode text to copy.");
            return;
        }
        copyToClipboard(txtTamilUni.text);
        alert("Tamil Unicode copied to clipboard!");
    };

    btnCopy.onClick = function () {
        if (!txtOutput.text) {
            alert("No converted text to copy.");
            return;
        }
        copyToClipboard(txtOutput.text);
        alert("Converted text copied to clipboard!");
    };

    btnApplyToLayer.onClick = function () {
        var layer = getActiveTextLayer();
        if (!layer) {
            alert("Please select an active text layer in Photoshop first.");
            return;
        }
        if (!txtOutput.text) {
            performConversion();
        }
        if (!txtOutput.text) {
            alert("Output text is empty.");
            return;
        }

        // Crucial: Reset TextCase to NORMAL so Photoshop does not turn lowercase ANSI glyphs into uppercase!
        try {
            layer.textItem.capitalization = TextCase.NORMAL;
        } catch (capErr) {}

        layer.textItem.contents = txtOutput.text;
        var fontName = txtFont.text;
        if (fontName && (rbUniToSen.value || rbTanglish.value)) {
            try {
                layer.textItem.font = fontName;
            } catch (e) {}
        }
        alert("Applied to layer '" + layer.name + "' successfully!\n(All-Caps has been turned off for proper SR Tamil rendering)");
    };

    btnBatchAll.onClick = function () {
        if (app.documents.length === 0) {
            alert("No active Photoshop document found.");
            return;
        }
        var doc = app.activeDocument;
        var textLayers = getAllTextLayers(doc);
        if (textLayers.length === 0) {
            alert("No text layers found in document.");
            return;
        }

        var confirmBatch = confirm("Found " + textLayers.length + " text layer(s).\nConvert all layers using current settings?");
        if (!confirmBatch) return;

        var count = 0;
        var fontName = txtFont.text;

        for (var i = 0; i < textLayers.length; i++) {
            var l = textLayers[i];
            var orig = l.textItem.contents;
            if (!orig) continue;

            orig = decodeUtf8Mojibake(orig);
            var res = "";
            if (rbTanglish.value) {
                res = unicodeToSentamil(tanglishToTamil(orig));
            } else if (rbUniToSen.value) {
                res = unicodeToSentamil(orig);
            } else {
                res = sentamilToUnicode(orig);
            }

            try {
                l.textItem.capitalization = TextCase.NORMAL;
            } catch (capErr) {}

            l.textItem.contents = res;

            if (fontName && (rbUniToSen.value || rbTanglish.value)) {
                try {
                    l.textItem.font = fontName;
                } catch (e) {}
            }
            count++;
        }

        alert("Successfully converted " + count + " text layer(s)!");
    };

    btnClose.onClick = function () {
        win.close();
    };

    // Run initial conversion and setup
    updateDisplayFonts();
    performConversion();
    win.center();
    win.show();
})();
