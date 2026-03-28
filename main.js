/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ./Lato-Black.ttf */ \"./src/Lato-Black.ttf\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&family=Cinzel:wght@400;700&display=swap);\"]);\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `@font-face {\r\n  font-family: 'MyFont';\r\n  src: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) format('truetype');\r\n  font-style: normal;\r\n}\r\n\r\n* {\r\n  margin: 0;\r\n  padding: 0;\r\n  box-sizing: border-box;\r\n}\r\n\r\n:root {\r\n  --fontPrimary: 'Cinzel', serif;\r\n  --fontSecondary: 'Noto Serif SC', serif;\r\n  --fontBody: 'MyFont', sans-serif;\r\n\r\n  --firstColor: #6e150e;\r\n  --blackredColor: #1a0605;\r\n  --goldenColor: #efd35a;\r\n  --goldenLight: #f7e89a;\r\n  --greyColor: #dfdfe4;\r\n  --whitColor: #e8fcf8;\r\n  --blackColor: #0d2f2a;\r\n  --redDeep: #8b0000;\r\n}\r\n\r\nbody {\r\n  font-family: var(--fontBody);\r\n  background-color: var(--firstColor);\r\n  min-height: 100vh;\r\n  overflow-x: hidden;\r\n}\r\n\r\n/* ── HEADER ── */\r\nheader {\r\n  display: flex;\r\n  padding: 16px 40px;\r\n  background-color: var(--blackredColor);\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  border-bottom: 2px solid var(--goldenColor);\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 100;\r\n}\r\n\r\nnav {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 40px;\r\n  position: absolute;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n}\r\n\r\n.logo {\r\n  width: 70px;\r\n  height: 70px;\r\n  border-radius: 50%;\r\n  object-fit: cover;\r\n  border: 2px solid var(--goldenColor);\r\n}\r\n\r\n.header-btn {\r\n  background-color: transparent;\r\n  border: none;\r\n  color: var(--goldenColor);\r\n  font-family: var(--fontPrimary);\r\n  font-size: 30px;\r\n  padding: 8px 20px;\r\n  cursor: pointer;\r\n  letter-spacing: 0.1rem;\r\n  transition: color 0.3s, border-bottom 0.3s;\r\n  border-bottom: 2px solid transparent;\r\n}\r\n\r\n.header-btn:hover {\r\n  color: var(--goldenLight);\r\n  border-bottom: 2px solid var(--goldenColor);\r\n}\r\n\r\n/* ── CONTENT ── */\r\n#content {\r\n  padding: 20px;\r\n}\r\n\r\n/* ── HOME ── */\r\n.container {\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: center;\r\n  gap: 60px;\r\n  min-height: calc(100vh - 100px);\r\n  padding: 60px 80px;\r\n}\r\n\r\n.content-img {\r\n  width: 48%;\r\n  height: 580px;\r\n  object-fit: cover;\r\n  border-radius: 12px;\r\n  border: 3px solid var(--goldenColor);\r\n  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.6);\r\n  flex-shrink: 0;\r\n}\r\n\r\n.welcomePara {\r\n  width: 52%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 36px;\r\n}\r\n\r\n.tag-line {\r\n  font-family: var(--fontSecondary);\r\n  color: var(--goldenColor);\r\n  font-size: 13px;\r\n  letter-spacing: 0.4rem;\r\n  text-transform: uppercase;\r\n  opacity: 0.85;\r\n}\r\n\r\nh1 {\r\n  font-family: var(--fontPrimary);\r\n  color: var(--goldenColor);\r\n  font-size: 52px;\r\n  line-height: 1.2;\r\n  letter-spacing: 0.15rem;\r\n  text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.divider {\r\n  width: 80px;\r\n  height: 3px;\r\n  background: var(--goldenColor);\r\n  border-radius: 2px;\r\n}\r\n\r\np {\r\n  font-family: var(--fontSecondary);\r\n  font-size: 16px;\r\n  color: var(--greyColor);\r\n  font-weight: 400;\r\n  letter-spacing: 0.05rem;\r\n  line-height: 1.9;\r\n  opacity: 0.9;\r\n}\r\n\r\n.contentBtn {\r\n  display: flex;\r\n  gap: 20px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.btnContent {\r\n  background-color: var(--goldenColor);\r\n  border: 2px solid var(--goldenColor);\r\n  color: var(--blackredColor);\r\n  border-radius: 6px;\r\n  font-family: var(--fontPrimary);\r\n  font-size: 15px;\r\n  font-weight: 700;\r\n  padding: 14px 36px;\r\n  cursor: pointer;\r\n  letter-spacing: 0.1rem;\r\n  transition: background-color 0.3s, color 0.3s;\r\n}\r\n\r\n.btnContent:hover {\r\n  background-color: transparent;\r\n  color: var(--goldenColor);\r\n}\r\n\r\n.btnContent.outline {\r\n  background-color: transparent;\r\n  color: var(--goldenColor);\r\n}\r\n\r\n.btnContent.outline:hover {\r\n  background-color: var(--goldenColor);\r\n  color: var(--blackredColor);\r\n}\r\n\r\n/* ── MENU ── */\r\n.menu-container {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 100%;\r\n  padding: 60px 80px;\r\n  gap: 40px;\r\n}\r\n\r\n.menu-container h1 {\r\n  font-family: var(--fontPrimary);\r\n  color: var(--goldenColor);\r\n  font-size: 50px;\r\n  letter-spacing: 0.3rem;\r\n  text-align: center;\r\n}\r\n\r\n.menu-container p {\r\n  font-family: var(--fontSecondary);\r\n  color: var(--greyColor);\r\n  font-size: 16px;\r\n  line-height: 1.9;\r\n  text-align: center;\r\n  max-width: 700px;\r\n  opacity: 0.9;\r\n}\r\n\r\n.cards-wrapper {\r\n  display: flex;\r\n  flex-direction: row;\r\n  gap: 30px;\r\n  flex-wrap: wrap;\r\n  justify-content: center;\r\n  width: 100%;\r\n}\r\n\r\n.card-menu {\r\n  background-color: var(--blackredColor);\r\n  border: 2px solid var(--goldenColor);\r\n  border-radius: 16px;\r\n  padding: 24px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 14px;\r\n  width: 280px;\r\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);\r\n  transition: transform 0.3s;\r\n}\r\n\r\n.card-menu:hover {\r\n  transform: translateY(-8px);\r\n}\r\n\r\n.card-menu img {\r\n  width: 180px;\r\n  height: 180px;\r\n  object-fit: cover;\r\n  border-radius: 50%;\r\n  border: 3px solid var(--goldenColor);\r\n}\r\n\r\n.card-menu h3 {\r\n  font-family: var(--fontPrimary);\r\n  color: var(--goldenColor);\r\n  font-size: 18px;\r\n  text-align: center;\r\n  letter-spacing: 0.1rem;\r\n}\r\n\r\n.card-menu button {\r\n  background-color: var(--goldenColor);\r\n  border: none;\r\n  color: var(--blackredColor);\r\n  font-family: var(--fontPrimary);\r\n  font-size: 14px;\r\n  font-weight: 700;\r\n  padding: 10px 28px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  letter-spacing: 0.1rem;\r\n  transition: background-color 0.3s, color 0.3s;\r\n}\r\n\r\n.card-menu button:hover {\r\n  background-color: transparent;\r\n  color: var(--goldenColor);\r\n  border: 1px solid var(--goldenColor);\r\n}\r\n\r\n/* ── ABOUT ── */\r\n.about-container {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 60px 80px;\r\n  gap: 40px;\r\n  width: 100%;\r\n}\r\n\r\n.about-container h1 {\r\n  font-family: var(--fontPrimary);\r\n  color: var(--goldenColor);\r\n  font-size: 50px;\r\n  letter-spacing: 0.3rem;\r\n  text-align: center;\r\n}\r\n\r\n.about-text {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 24px;\r\n  max-width: 800px;\r\n  text-align: center;\r\n}\r\n\r\n.about-values {\r\n  display: flex;\r\n  flex-direction: row;\r\n  gap: 30px;\r\n  flex-wrap: wrap;\r\n  justify-content: center;\r\n  width: 100%;\r\n  margin-top: 20px;\r\n}\r\n\r\n.value-card {\r\n  background-color: var(--blackredColor);\r\n  border: 2px solid var(--goldenColor);\r\n  border-radius: 16px;\r\n  padding: 30px 24px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 14px;\r\n  width: 280px;\r\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);\r\n  transition: transform 0.3s;\r\n  text-align: center;\r\n}\r\n\r\n.value-card:hover {\r\n  transform: translateY(-8px);\r\n}\r\n\r\n.value-icon {\r\n  font-size: 48px;\r\n}\r\n\r\n.value-card h3 {\r\n  font-family: var(--fontPrimary);\r\n  color: var(--goldenColor);\r\n  font-size: 20px;\r\n  letter-spacing: 0.1rem;\r\n}\r\n\r\n.value-card p {\r\n  font-family: var(--fontSecondary);\r\n  color: var(--greyColor);\r\n  font-size: 14px;\r\n  line-height: 1.8;\r\n  opacity: 0.9;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://project-restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/Lato-Black.ttf"
/*!****************************!*\
  !*** ./src/Lato-Black.ttf ***!
  \****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"57dee8aface5572f9101.ttf\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/Lato-Black.ttf?\n}");

/***/ },

/***/ "./src/images/background-img.jpg"
/*!***************************************!*\
  !*** ./src/images/background-img.jpg ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"62b8cc982aad993bbc93.jpg\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/images/background-img.jpg?\n}");

/***/ },

/***/ "./src/images/image1.png"
/*!*******************************!*\
  !*** ./src/images/image1.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"037010607736f1ae2d66.png\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/images/image1.png?\n}");

/***/ },

/***/ "./src/images/image2.png"
/*!*******************************!*\
  !*** ./src/images/image2.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"76332969caf8845ce827.png\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/images/image2.png?\n}");

/***/ },

/***/ "./src/images/image3.png"
/*!*******************************!*\
  !*** ./src/images/image3.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"fc58b87c21a15b323560.png\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/images/image3.png?\n}");

/***/ },

/***/ "./src/images/logo.png"
/*!*****************************!*\
  !*** ./src/images/logo.png ***!
  \*****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"4a15d403a5c422760519.png\";\n\n//# sourceURL=webpack://project-restaurant-page/./src/images/logo.png?\n}");

/***/ },

/***/ "./src/Home.js"
/*!*********************!*\
  !*** ./src/Home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderHome: () => (/* binding */ renderHome)\n/* harmony export */ });\n/* harmony import */ var _images_background_img_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/background-img.jpg */ \"./src/images/background-img.jpg\");\n\r\n\r\n\r\n\r\n// ── CONTENT ──\r\nfunction createImage() {\r\n  const img = new Image();\r\n  img.src = _images_background_img_jpg__WEBPACK_IMPORTED_MODULE_0__;\r\n  img.alt = \"Chinese cuisine\";\r\n  img.classList.add(\"content-img\");\r\n  return img;\r\n}\r\nfunction createTagLine() {\r\n  const tag = document.createElement(\"span\");\r\n  tag.classList.add(\"tag-line\");\r\n  tag.textContent = \"✦ Authentic Chinese Cuisine ✦\";\r\n  return tag;\r\n}\r\n\r\nfunction createHeading() {\r\n  const h1 = document.createElement(\"h1\");\r\n  h1.innerHTML = \"Where Every Bite <br/> Tells a Story\";\r\n  return h1;\r\n}\r\n\r\nfunction createDivider() {\r\n  const div = document.createElement(\"div\");\r\n  div.classList.add(\"divider\");\r\n  return div;\r\n}\r\n\r\nfunction createParagraph() {\r\n  const p = document.createElement(\"p\");\r\n  p.textContent =\r\n    \"Rooted in centuries of culinary tradition, our kitchen brings the soul of China to your table. Each dish is prepared with time-honored recipes passed down through generations, where the harmony of flavors reflects the ancient philosophy of balance and wholeness. Come, sit, and let the aromas of the East tell their story.\";\r\n  return p;\r\n}\r\n\r\nfunction createButtons() {\r\n  const contentBtn = document.createElement(\"div\");\r\n  contentBtn.classList.add(\"contentBtn\");\r\n\r\n  const btn1 = document.createElement(\"button\");\r\n  btn1.classList.add(\"btnContent\");\r\n  btn1.textContent = \"Order Now\";\r\n\r\n  const btn2 = document.createElement(\"button\");\r\n  btn2.classList.add(\"btnContent\", \"outline\");\r\n  btn2.textContent = \"Explore Our Menu\";\r\n\r\n  contentBtn.append(btn1, btn2);\r\n  return contentBtn;\r\n}\r\n\r\nfunction createWelcomePara() {\r\n  const welcomePara = document.createElement(\"div\");\r\n  welcomePara.classList.add(\"welcomePara\");\r\n\r\n  welcomePara.append(\r\n    createTagLine(),\r\n    createHeading(),\r\n    createDivider(),\r\n    createParagraph(),\r\n    createButtons(),\r\n  );\r\n\r\n  return welcomePara;\r\n}\r\n\r\nfunction renderHome() {\r\n  const content = document.getElementById(\"content\");\r\n  content.innerHTML = \"\";\r\n\r\n  const container = document.createElement(\"div\");\r\n  container.classList.add(\"container\");\r\n\r\n  container.append(createWelcomePara(), createImage()); // ← both inside container\r\n  content.appendChild(container);\r\n}\r\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/Home.js?\n}");

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderAbout: () => (/* binding */ renderAbout)\n/* harmony export */ });\nfunction createAboutHeading() {\r\n  const h1 = document.createElement(\"h1\");\r\n  h1.textContent = \"Our Story\";\r\n  return h1;\r\n}\r\n\r\nfunction createAboutDivider() {\r\n  const div = document.createElement(\"div\");\r\n  div.classList.add(\"divider\");\r\n  return div;\r\n}\r\n\r\nfunction createAboutText() {\r\n  const wrapper = document.createElement(\"div\");\r\n  wrapper.classList.add(\"about-text\");\r\n\r\n  const p1 = document.createElement(\"p\");\r\n  p1.textContent =\r\n    \"Born from a deep love of Chinese culinary tradition, our restaurant opened its doors with one simple mission — to bring the authentic flavors of China to your table. Every recipe we use has been passed down through generations, carefully preserved and lovingly prepared.\";\r\n\r\n  const p2 = document.createElement(\"p\");\r\n  p2.textContent =\r\n    \"Our chefs trained in the heart of China, mastering the art of balance between sweet, sour, salty, and spicy. From the smoky woks of Sichuan to the delicate dim sum parlors of Canton, our menu is a journey across the rich culinary landscape of China.\";\r\n\r\n  const p3 = document.createElement(\"p\");\r\n  p3.textContent =\r\n    \"We believe food is more than nourishment — it is culture, memory, and togetherness. When you sit at our table, you become part of our family. Welcome.\";\r\n\r\n  wrapper.append(p1, p2, p3);\r\n  return wrapper;\r\n}\r\n\r\nfunction createAboutValues() {\r\n  const wrapper = document.createElement(\"div\");\r\n  wrapper.classList.add(\"about-values\");\r\n\r\n  const values = [\r\n    { icon: \"🍜\", title: \"Authenticity\", desc: \"Every dish follows traditional recipes unchanged for generations.\" },\r\n    { icon: \"🌿\", title: \"Fresh Ingredients\", desc: \"We source only the finest local and imported ingredients daily.\" },\r\n    { icon: \"❤️\", title: \"Made with Love\", desc: \"Each meal is prepared with care, passion, and deep respect for the craft.\" },\r\n  ];\r\n\r\n  values.forEach(({ icon, title, desc }) => {\r\n    const card = document.createElement(\"div\");\r\n    card.classList.add(\"value-card\");\r\n\r\n    const iconEl = document.createElement(\"span\");\r\n    iconEl.classList.add(\"value-icon\");\r\n    iconEl.textContent = icon;\r\n\r\n    const titleEl = document.createElement(\"h3\");\r\n    titleEl.textContent = title;\r\n\r\n    const descEl = document.createElement(\"p\");\r\n    descEl.textContent = desc;\r\n\r\n    card.append(iconEl, titleEl, descEl);\r\n    wrapper.appendChild(card);\r\n  });\r\n\r\n  return wrapper;\r\n}\r\n\r\nfunction renderAbout() {\r\n  const content = document.getElementById(\"content\");\r\n  content.innerHTML = \"\";\r\n\r\n  const aboutContainer = document.createElement(\"div\");\r\n  aboutContainer.classList.add(\"about-container\");\r\n\r\n  aboutContainer.append(\r\n    createAboutHeading(),\r\n    createAboutDivider(),\r\n    createAboutText(),\r\n    createAboutValues()\r\n  );\r\n\r\n  content.appendChild(aboutContainer);\r\n}\r\n\r\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/about.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _images_logo_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/logo.png */ \"./src/images/logo.png\");\n/* harmony import */ var _Home_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Home.js */ \"./src/Home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\r\n\r\n\r\n\r\n\r\n// ── HEADER ──\r\nfunction createLogo() {\r\n  const img = new Image();\r\n  img.src = _images_logo_png__WEBPACK_IMPORTED_MODULE_1__;\r\n  img.alt = \"Restaurant Logo\";\r\n  img.classList.add(\"logo\");\r\n  return img;\r\n}\r\n\r\nfunction renderHeader() {\r\n  const header = document.querySelector(\"header\");\r\n  header.prepend(createLogo()); // ← prepend puts logo on the far left\r\n}\r\n\r\nconst btns = document.querySelectorAll(\".header-btn\");\r\nbtns.forEach((button) => {\r\n  if (button.textContent == \"Home\") {\r\n    button.addEventListener(\"click\", _Home_js__WEBPACK_IMPORTED_MODULE_2__.renderHome);\r\n  } else if (button.textContent == \"Menu\") {\r\n    button.addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_3__.renderMenu);\r\n  } else {\r\n    button.addEventListener(\"click\", _about_js__WEBPACK_IMPORTED_MODULE_4__.renderAbout);\r\n  }\r\n});\r\n\r\nrenderHeader();\r\n(0,_Home_js__WEBPACK_IMPORTED_MODULE_2__.renderHome)(); // ← runs home by default on load\r\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderMenu: () => (/* binding */ renderMenu)\n/* harmony export */ });\n/* harmony import */ var _images_image1_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/image1.png */ \"./src/images/image1.png\");\n/* harmony import */ var _images_image2_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/image2.png */ \"./src/images/image2.png\");\n/* harmony import */ var _images_image3_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/image3.png */ \"./src/images/image3.png\");\n\r\n\r\n\r\n\r\nfunction createMenuHead() {\r\n  const h1 = document.createElement(\"h1\");\r\n  h1.innerHTML = \"OUR MENU\";\r\n  return h1;\r\n}\r\nfunction creatParagraph() {\r\n  const p = document.createElement(\"p\");\r\n  p.innerHTML =\r\n    \"Every dish on our menu tells a story of ancient culinary traditions passed down through generations. We source only the finest ingredients — from fragrant Sichuan peppercorns to hand-harvested jasmine rice — to bring you an authentic taste of China that warms both the body and the soul.\";\r\n  return p;\r\n}\r\nfunction creatCardfirstMenu() {\r\n  const card = document.createElement(\"div\");\r\n  card.classList.add(\"card-menu\");\r\n\r\n  const img1 = new Image();\r\n  img1.src = _images_image1_png__WEBPACK_IMPORTED_MODULE_0__;\r\n\r\n  const name = document.createElement(\"h3\");\r\n  name.innerHTML = \"Kung Pao Chicken\";\r\n\r\n  const prix = document.createElement(\"h3\");\r\n  prix.innerHTML = \"$15\";\r\n\r\n  const btnBuy = document.createElement(\"button\");\r\n  btnBuy.innerText = \"Buy Now\";\r\n  card.append(img1, name, prix, btnBuy);\r\n  return card;\r\n}\r\nfunction creatCardSecndtMenu() {\r\n  const card = document.createElement(\"div\");\r\n  card.classList.add(\"card-menu\");\r\n\r\n  const img2 = new Image();\r\n  img2.src = _images_image2_png__WEBPACK_IMPORTED_MODULE_1__;\r\n\r\n  const name = document.createElement(\"h3\");\r\n  name.innerHTML = \"Tonkotsu Ramen\";\r\n\r\n  const prix = document.createElement(\"h3\");\r\n  prix.innerHTML = \"$16\";\r\n\r\n  const btnBuy = document.createElement(\"button\");\r\n  btnBuy.innerText = \"Buy Now\";\r\n  card.append(img2, name, prix, btnBuy);\r\n  return card;\r\n}\r\nfunction creatCardthirdtMenu() {\r\n  const card = document.createElement(\"div\");\r\n  card.classList.add(\"card-menu\");\r\n\r\n  const img3 = new Image();\r\n  img3.src = _images_image3_png__WEBPACK_IMPORTED_MODULE_2__;\r\n\r\n  const name = document.createElement(\"h3\");\r\n  name.innerHTML = \"Mapo Tofu\";\r\n\r\n  const prix = document.createElement(\"h3\");\r\n  prix.innerHTML = \"$10\";\r\n\r\n  const btnBuy = document.createElement(\"button\");\r\n  btnBuy.innerText = \"Buy Now\";\r\n  card.append(img3, name, prix, btnBuy);\r\n  return card;\r\n}\r\nfunction renderMenu() {\r\n  const content = document.getElementById(\"content\");\r\n  content.innerHTML = \"\";\r\n\r\n  const menuContainer = document.createElement(\"div\");\r\n  menuContainer.classList.add(\"menu-container\");\r\n\r\n  const cardsWrapper = document.createElement(\"div\");\r\n  cardsWrapper.classList.add(\"cards-wrapper\");\r\n\r\n  cardsWrapper.append(\r\n    creatCardfirstMenu(),\r\n    creatCardSecndtMenu(),\r\n    creatCardthirdtMenu(),\r\n  );\r\n\r\n  menuContainer.append(createMenuHead(), creatParagraph(), cardsWrapper);\r\n\r\n  content.appendChild(menuContainer);\r\n}\r\n\r\n\r\n\n\n//# sourceURL=webpack://project-restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;