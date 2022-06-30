(function () {
  function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }

  (window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"], {
    /***/
    "+MO+":
    /*!********************************************************************!*\
      !*** ./src/app/pages/product-catalog/product-catalog.component.ts ***!
      \********************************************************************/

    /*! exports provided: ProductCatalogComponent */

    /***/
    function MO(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ProductCatalogComponent", function () {
        return ProductCatalogComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_product_catalog_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./product-catalog.component.html */
      "zXDk");
      /* harmony import */


      var _product_catalog_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./product-catalog.component.css */
      "3rvM");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");

      var ProductCatalogComponent = /*#__PURE__*/function () {
        function ProductCatalogComponent(http, dialog, actRoute, router) {
          _classCallCheck(this, ProductCatalogComponent);

          this.http = http;
          this.dialog = dialog;
          this.actRoute = actRoute;
          this.router = router;
          this.name = "Angular " + _angular_core__WEBPACK_IMPORTED_MODULE_3__["VERSION"].major;
          this.response = [];
          this.question = [];
        }

        _createClass(ProductCatalogComponent, [{
          key: "quizStart",
          value: function quizStart() {
            this.timer(1);
            var headElement = document.getElementById("headButtons");
            headElement.style.display = 'none';
            var questionElement = document.getElementById("question");
            questionElement.setAttribute('style', 'display: block !important;');
          }
        }, {
          key: "timer",
          value: function timer(minute) {
            var _this = this;

            // let minute = 1;
            var seconds = minute * 30;
            var textSec = "0";
            var statSec = 30;
            var prefix = minute < 10 ? "0" : "";
            var timer = setInterval(function () {
              seconds--;
              if (statSec != 0) statSec--;else statSec = 29;

              if (statSec < 10) {
                textSec = "0" + statSec;
              } else textSec = statSec;

              _this.display = "".concat(prefix).concat(Math.floor(seconds / 60), ":").concat(textSec);

              if (seconds == 0) {
                console.log("finished");
                clearInterval(timer);
                var resultElement = document.getElementById("result");
                resultElement.style.display = 'block';
              }
            }, 1000);
          }
        }, {
          key: "showNext",
          value: function showNext() {
            var resultElement = document.getElementById("result");
            resultElement.style.display = 'none';
            var nextElement = document.getElementById("next");
            nextElement.style.display = 'block';
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this2 = this;

            this.campaign_code = this.actRoute.snapshot.params['id'];
            console.log(this.campaign_code);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/totaldata?campaignCode=' + this.campaign_code).subscribe(function (result) {
              console.log(result);
              _this2.response = result;
              _this2.question = result['totalCount']['campaignsQuestions'];
              _this2.totalque = result['totalCount']['campaignsQuestions'].length;
            });
          }
        }]);

        return ProductCatalogComponent;
      }();

      ProductCatalogComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_7__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_7__["Router"]
        }];
      };

      ProductCatalogComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-product-catalog',
        template: _raw_loader_product_catalog_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_product_catalog_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"], _angular_router__WEBPACK_IMPORTED_MODULE_7__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_7__["Router"]])], ProductCatalogComponent);
      /***/
    },

    /***/
    "+OEC":
    /*!*************************************************************************!*\
      !*** ./src/app/pages/view-que-campaign/view-que-campaign.component.css ***!
      \*************************************************************************/

    /*! exports provided: default */

    /***/
    function OEC(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".card-header{\n    display: flex;\n    justify-content: space-between;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1xdWUtY2FtcGFpZ24vdmlldy1xdWUtY2FtcGFpZ24uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGFBQWE7SUFDYiw4QkFBOEI7QUFDbEMiLCJmaWxlIjoic3JjL2FwcC9wYWdlcy92aWV3LXF1ZS1jYW1wYWlnbi92aWV3LXF1ZS1jYW1wYWlnbi5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNhcmQtaGVhZGVye1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufSJdfQ== */";
      /***/
    },

    /***/
    "+gTA":
    /*!*******************************************************************!*\
      !*** ./src/app/pages/view-questions/view-questions.component.css ***!
      \*******************************************************************/

    /*! exports provided: default */

    /***/
    function gTA(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".main-content {\n    /* padding: 0 30px 30px; */\n    min-height: calc(100vh - 123px);\n    margin-top: 93px;\n}\n\n.row {\n    display: flex;\n    flex-wrap: wrap;\n    margin-right: -15px;\n    margin-left: -15px;\n}\n\n.col-md-12 {\n    flex: 0 0 100%;\n    max-width: 100%;\n}\n\n.card {\n    border-radius: 12px;\n    box-shadow: 0 6px 10px -4px rgb(0 0 0 / 15%);\n    background-color: #fff;\n    color: #252422;\n    margin-bottom: 20px;\n    position: relative;\n    border: 0;\n    transition: transform .3s cubic-bezier(.34,2,.6,1),box-shadow .2s ease;\n}\n\n.card {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    word-wrap: break-word;\n    background-clip: border-box;\n}\n\n.card .card-header:not([data-background-color]) {\n    background-color: transparent;\n}\n\n.card .card-header {\n    padding: 15px 15px 0;\n    border: 0;\n}\n\n.card-header:first-child {\n    border-radius: calc(0.25rem - 1px) calc(0.25rem - 1px) 0 0;\n}\n\n.card .card-header .card-title {\n    margin-top: 10px;\n}\n\n.card-title {\n    margin-bottom: 0.75rem;\n    float: left;\n}\n\n.h4, h4 {\n    font-size: 1.714em;\n    line-height: 1.45em;\n    margin-top: 30px;\n    margin-bottom: 15px;\n}\n\n.Add-items {\n    float: right;\n    background-color: #ed1c24!important;\n}\n\n.card .card-body {\n    padding: 15px 15px 10px;\n}\n\n.table-responsive {\n    overflow: scroll;\n    padding-bottom: 10px;\n}\n\n.table {\n    width: 100%;\n    margin-bottom: 1rem;\n    color: #212529;\n    border-collapse: collapse;\n}\n\n.text-primary, a.text-primary:focus, a.text-primary:hover {\n    color: #ed1c24 !important;\n}\n\n.table thead th {\n    vertical-align: bottom;\n    border-bottom: 2px solid #dee2e6;\n}\n\n.table thead th {\n    vertical-align: bottom;\n    border-bottom: 2px solid #dee2e6;\n}\n\n.text-center {\n    text-align: center!important;\n}\n\n.table td, .table th {\n    padding: 0.75rem;\n    border-top: 1px solid #dee2e6;\n}\n\n.text-right {\n    text-align: right!important;\n}\n\n.table>tbody>tr>td {\n    padding: 12px 7px;\n    vertical-align: middle;\n}\n\n.table>tbody>tr>td .product-image-width {\n    width:180px;\n    height:auto;\n}\n\n.sidebar[data-active-color=warning] .nav li.active > a {\n    color: #ed1c24 !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1xdWVzdGlvbnMvdmlldy1xdWVzdGlvbnMuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLDBCQUEwQjtJQUMxQiwrQkFBK0I7SUFDL0IsZ0JBQWdCO0FBQ3BCOztBQUVBO0lBQ0ksYUFBYTtJQUNiLGVBQWU7SUFDZixtQkFBbUI7SUFDbkIsa0JBQWtCO0FBQ3RCOztBQUVBO0lBQ0ksY0FBYztJQUNkLGVBQWU7QUFDbkI7O0FBRUE7SUFDSSxtQkFBbUI7SUFDbkIsNENBQTRDO0lBQzVDLHNCQUFzQjtJQUN0QixjQUFjO0lBQ2QsbUJBQW1CO0lBQ25CLGtCQUFrQjtJQUNsQixTQUFTO0lBRVQsc0VBQXNFO0FBRTFFOztBQUVBO0lBQ0ksYUFBYTtJQUNiLHNCQUFzQjtJQUN0QixZQUFZO0lBQ1oscUJBQXFCO0lBQ3JCLDJCQUEyQjtBQUMvQjs7QUFFQTtJQUNJLDZCQUE2QjtBQUNqQzs7QUFFQTtJQUNJLG9CQUFvQjtJQUNwQixTQUFTO0FBQ2I7O0FBRUE7SUFDSSwwREFBMEQ7QUFDOUQ7O0FBRUE7SUFDSSxnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsV0FBVztBQUNmOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLG1CQUFtQjtJQUNuQixnQkFBZ0I7SUFDaEIsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksWUFBWTtJQUNaLG1DQUFtQztBQUN2Qzs7QUFFQTtJQUNJLHVCQUF1QjtBQUMzQjs7QUFFQTtJQUNJLGdCQUFnQjtJQUNoQixvQkFBb0I7QUFDeEI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsbUJBQW1CO0lBQ25CLGNBQWM7SUFDZCx5QkFBeUI7QUFDN0I7O0FBRUE7SUFDSSx5QkFBeUI7QUFDN0I7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsZ0NBQWdDO0FBQ3BDOztBQUVBO0lBQ0ksc0JBQXNCO0lBQ3RCLGdDQUFnQztBQUNwQzs7QUFFQTtJQUNJLDRCQUE0QjtBQUNoQzs7QUFFQTtJQUNJLGdCQUFnQjtJQUNoQiw2QkFBNkI7QUFDakM7O0FBRUE7SUFDSSwyQkFBMkI7QUFDL0I7O0FBRUE7SUFDSSxpQkFBaUI7SUFDakIsc0JBQXNCO0FBQzFCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFdBQVc7QUFDZjs7QUFFQTtJQUNJLHlCQUF5QjtBQUM3QiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3ZpZXctcXVlc3Rpb25zL3ZpZXctcXVlc3Rpb25zLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubWFpbi1jb250ZW50IHtcbiAgICAvKiBwYWRkaW5nOiAwIDMwcHggMzBweDsgKi9cbiAgICBtaW4taGVpZ2h0OiBjYWxjKDEwMHZoIC0gMTIzcHgpO1xuICAgIG1hcmdpbi10b3A6IDkzcHg7XG59XG5cbi5yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC13cmFwOiB3cmFwO1xuICAgIG1hcmdpbi1yaWdodDogLTE1cHg7XG4gICAgbWFyZ2luLWxlZnQ6IC0xNXB4O1xufVxuXG4uY29sLW1kLTEyIHtcbiAgICBmbGV4OiAwIDAgMTAwJTtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG59XG5cbi5jYXJkIHtcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xuICAgIGJveC1zaGFkb3c6IDAgNnB4IDEwcHggLTRweCByZ2IoMCAwIDAgLyAxNSUpO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gICAgY29sb3I6ICMyNTI0MjI7XG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYm9yZGVyOiAwO1xuICAgIHRyYW5zaXRpb246IGJveC1zaGFkb3cgLjJzIGVhc2UsLXdlYmtpdC10cmFuc2Zvcm0gLjNzIGN1YmljLWJlemllciguMzQsMiwuNiwxKTtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGN1YmljLWJlemllciguMzQsMiwuNiwxKSxib3gtc2hhZG93IC4ycyBlYXNlO1xuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuM3MgY3ViaWMtYmV6aWVyKC4zNCwyLC42LDEpLGJveC1zaGFkb3cgLjJzIGVhc2UsLXdlYmtpdC10cmFuc2Zvcm0gLjNzIGN1YmljLWJlemllciguMzQsMiwuNiwxKTtcbn1cblxuLmNhcmQge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBtaW4td2lkdGg6IDA7XG4gICAgd29yZC13cmFwOiBicmVhay13b3JkO1xuICAgIGJhY2tncm91bmQtY2xpcDogYm9yZGVyLWJveDtcbn1cblxuLmNhcmQgLmNhcmQtaGVhZGVyOm5vdChbZGF0YS1iYWNrZ3JvdW5kLWNvbG9yXSkge1xuICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O1xufVxuXG4uY2FyZCAuY2FyZC1oZWFkZXIge1xuICAgIHBhZGRpbmc6IDE1cHggMTVweCAwO1xuICAgIGJvcmRlcjogMDtcbn1cblxuLmNhcmQtaGVhZGVyOmZpcnN0LWNoaWxkIHtcbiAgICBib3JkZXItcmFkaXVzOiBjYWxjKDAuMjVyZW0gLSAxcHgpIGNhbGMoMC4yNXJlbSAtIDFweCkgMCAwO1xufVxuXG4uY2FyZCAuY2FyZC1oZWFkZXIgLmNhcmQtdGl0bGUge1xuICAgIG1hcmdpbi10b3A6IDEwcHg7XG59XG5cbi5jYXJkLXRpdGxlIHtcbiAgICBtYXJnaW4tYm90dG9tOiAwLjc1cmVtO1xuICAgIGZsb2F0OiBsZWZ0O1xufVxuXG4uaDQsIGg0IHtcbiAgICBmb250LXNpemU6IDEuNzE0ZW07XG4gICAgbGluZS1oZWlnaHQ6IDEuNDVlbTtcbiAgICBtYXJnaW4tdG9wOiAzMHB4O1xuICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XG59XG5cbi5BZGQtaXRlbXMge1xuICAgIGZsb2F0OiByaWdodDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZWQxYzI0IWltcG9ydGFudDtcbn1cblxuLmNhcmQgLmNhcmQtYm9keSB7XG4gICAgcGFkZGluZzogMTVweCAxNXB4IDEwcHg7XG59XG5cbi50YWJsZS1yZXNwb25zaXZlIHtcbiAgICBvdmVyZmxvdzogc2Nyb2xsO1xuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xufVxuXG4udGFibGUge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIG1hcmdpbi1ib3R0b206IDFyZW07XG4gICAgY29sb3I6ICMyMTI1Mjk7XG4gICAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbn1cblxuLnRleHQtcHJpbWFyeSwgYS50ZXh0LXByaW1hcnk6Zm9jdXMsIGEudGV4dC1wcmltYXJ5OmhvdmVyIHtcbiAgICBjb2xvcjogI2VkMWMyNCAhaW1wb3J0YW50O1xufVxuXG4udGFibGUgdGhlYWQgdGgge1xuICAgIHZlcnRpY2FsLWFsaWduOiBib3R0b207XG4gICAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICNkZWUyZTY7XG59XG5cbi50YWJsZSB0aGVhZCB0aCB7XG4gICAgdmVydGljYWwtYWxpZ246IGJvdHRvbTtcbiAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgI2RlZTJlNjtcbn1cblxuLnRleHQtY2VudGVyIHtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXIhaW1wb3J0YW50O1xufVxuXG4udGFibGUgdGQsIC50YWJsZSB0aCB7XG4gICAgcGFkZGluZzogMC43NXJlbTtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgI2RlZTJlNjtcbn1cblxuLnRleHQtcmlnaHQge1xuICAgIHRleHQtYWxpZ246IHJpZ2h0IWltcG9ydGFudDtcbn1cblxuLnRhYmxlPnRib2R5PnRyPnRkIHtcbiAgICBwYWRkaW5nOiAxMnB4IDdweDtcbiAgICB2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1xufVxuXG4udGFibGU+dGJvZHk+dHI+dGQgLnByb2R1Y3QtaW1hZ2Utd2lkdGgge1xuICAgIHdpZHRoOjE4MHB4O1xuICAgIGhlaWdodDphdXRvO1xufVxuXG4uc2lkZWJhcltkYXRhLWFjdGl2ZS1jb2xvcj13YXJuaW5nXSAubmF2IGxpLmFjdGl2ZSA+IGEge1xuICAgIGNvbG9yOiAjZWQxYzI0ICFpbXBvcnRhbnQ7XG59Il19 */";
      /***/
    },

    /***/
    "/VFF":
    /*!*************************************************!*\
      !*** ./src/app/pages/users/users.component.css ***!
      \*************************************************/

    /*! exports provided: default */

    /***/
    function VFF(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VzZXJzL3VzZXJzLmNvbXBvbmVudC5jc3MifQ== */";
      /***/
    },

    /***/
    "/hC1":
    /*!****************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/add-product/add-product.component.html ***!
      \****************************************************************************************************/

    /*! exports provided: default */

    /***/
    function hC1(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Add Your Product Detail</h4>\n            </div>\n            <div class=\"card-body\">\n                <form class=\"addform-section\">\n                    <div class=\"row row1\">\n                        <div class=\"col-md-6 px-1\">\n                            <div class=\"form-group\">\n                            <label>Product Name</label>\n                            <input type=\"text\" class=\"form-control\" placeholder=\"Username\" value=\"Milk Soft Cream\">\n                            </div>\n                        </div>\n                    \n                        <div class=\"col-md-6 px-1\">\n                            <div class=\"form-group\">\n                            <label for=\"exampleInputEmail1\">Product Brand Name</label>\n                            <input type=\"email\" class=\"form-control\" placeholder=\"Lakme\">\n                            </div>\n                        </div>\n                        \n                    </div>\n\n                    <br>\n                    <div class=\"column\">\n                        <div class=\"col-md-4 px-1\">\n                            <div class=\"form-group upload-image\">\n                                <label for=\"exampleFormControlFile1\">Click to Upload Product Image</label>\n                                <input type=\"file\" class=\"form-control-file\" id=\"exampleFormControlFile1\">\n                            </div>\n                        </div>\n                    \n                        <div class=\"col-md-12 px-1\">\n                            <div class=\"form-group\">\n                                <label for=\"exampleFormControlTextarea1\" class=\"form-label\">Product Description</label>\n                                <textarea class=\"form-control\" id=\"exampleFormControlTextarea1\" rows=\"3\">Lakme is a good product...</textarea>\n                            </div>\n                        </div>\n                        \n                    </div>\n                    <br>\n\n                    <div class=\"row row2\">\n                        <div class=\"col-md-6 px-1\">\n                            <div class=\"form-group\">\n                                <select class=\"form-select product-select\" aria-label=\"Default select example\">\n                                    <option selected>Select Your Product Available Location</option>\n                                    <option value=\"1\">One</option>\n                                    <option value=\"2\">Two</option>\n                                    <option value=\"3\">Three</option>\n                                </select>\n                            </div>\n                        </div>\n                    \n                        <div class=\"col-md-6 px-1\">\n                            <div class=\"form-group\">\n                                <select class=\"form-select product-select\" aria-label=\"Default select example\">\n                                    <option selected>Choose Your Product Category</option>\n                                    <option value=\"1\">One</option>\n                                    <option value=\"2\">Two</option>\n                                    <option value=\"3\">Three</option>\n                                </select>\n                            </div>\n                        </div>\n                        \n                    </div>\n\n                    <div class=\"row align-items-start row_design\" style=\"float:right;\">\n                        <a routerLink=\"/dashboard\"><button type=\"button\" class=\"btn btn-warning submit_but\">Add</button></a>\n                    </div>\n                </form>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n";
      /***/
    },

    /***/
    0:
    /*!***************************!*\
      !*** multi ./src/main.ts ***!
      \***************************/

    /*! no static exports found */

    /***/
    function _(module, exports, __webpack_require__) {
      module.exports = __webpack_require__(
      /*! /var/www/html/airtel_trivia_admin/src/main.ts */
      "zUnb");
      /***/
    },

    /***/
    "1Cp4":
    /*!****************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-school/view-school.component.html ***!
      \****************************************************************************************************/

    /*! exports provided: default */

    /***/
    function Cp4(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">School Detail</h4>\n                <a routerLink=\"/add-school\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add School</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">School Name</th>\n                            <th class=\"text-center\">School Code</th>\n                            <th class=\"text-center\">Province</th>\n                            <th class=\"text-center\">District</th>\n                            <th class=\"text-center\">Commune</th>\n                            <th class=\"text-center\">School Head Master</th>\n                            <th class=\"text-center\">School Contact</th>\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let school of response\">\n                                <td class=\"text-center\">{{school.id}}</td>\n                                <td class=\"text-center\">{{school.schoolname}}</td>\n                                <td class=\"text-center\">{{school.idcode}}</td>\n                                <td class=\"text-center\">{{school.province}}</td>\n                                <td class=\"text-center\">{{school.district}}</td>\n                                <td class=\"text-center\">{{school.commune}}</td>\n                                <td class=\"text-center\">{{school.schoolheadmaster}}</td>\n                                <td class=\"text-center\">{{school.schoolcontact}}</td>\n                                <td class=\"text-center\">\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-school/' +school.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"schoolDelete(school.id)\">Delete</button> \n                                </td>\n                                <!-- <ng-template #template>\n                                    <div class=\"confirm-order\">\n                                      <h2 class=\"title\">Are You Sure!</h2>\n                                      <button (click)='SchoolDelete(school.id)'>Yes</button>\n                                      <a href=\"/#/view-school\"><button>No</button></a>\n                                    </div>\n                                  </ng-template> -->\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n\n";
      /***/
    },

    /***/
    "1czS":
    /*!*********************************************************!*\
      !*** ./src/app/pages/locations/locations.component.css ***!
      \*********************************************************/

    /*! exports provided: default */

    /***/
    function czS(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2xvY2F0aW9ucy9sb2NhdGlvbnMuY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "2NOD":
    /*!**************************************************************!*\
      !*** ./src/app/pages/update-class/update-class.component.ts ***!
      \**************************************************************/

    /*! exports provided: UpdateClassComponent */

    /***/
    function NOD(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateClassComponent", function () {
        return UpdateClassComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_class_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-class.component.html */
      "QsTl");
      /* harmony import */


      var _update_class_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-class.component.css */
      "Tgkr");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateClassComponent = /*#__PURE__*/function () {
        //class_status!: any
        function UpdateClassComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateClassComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateClassComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this3 = this;

            this.classid = this.actRoute.snapshot.params['id'];
            console.log(this.classid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/classesbyId/' + this.classid).subscribe(function (result) {
              console.log(result);
              _this3.response = result;
              _this3.class_name = _this3.response['class_name']; //this.class_status = this.response['class_status'];
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this4 = this;

            if (data.class_name != '') {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/updateclasses/' + this.classid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this4._location.back();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateClassComponent;
      }();

      UpdateClassComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateClassComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-class',
        template: _raw_loader_update_class_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_class_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateClassComponent);
      /***/
    },

    /***/
    "2wsA":
    /*!****************************************************************!*\
      !*** ./src/app/pages/order-details/order-details.component.ts ***!
      \****************************************************************/

    /*! exports provided: OrderDetailsComponent */

    /***/
    function wsA(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "OrderDetailsComponent", function () {
        return OrderDetailsComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_order_details_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./order-details.component.html */
      "yv/5");
      /* harmony import */


      var _order_details_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./order-details.component.css */
      "oVDZ");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var OrderDetailsComponent = /*#__PURE__*/function () {
        function OrderDetailsComponent() {
          _classCallCheck(this, OrderDetailsComponent);
        }

        _createClass(OrderDetailsComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return OrderDetailsComponent;
      }();

      OrderDetailsComponent.ctorParameters = function () {
        return [];
      };

      OrderDetailsComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-order-details',
        template: _raw_loader_order_details_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_order_details_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], OrderDetailsComponent);
      /***/
    },

    /***/
    "3rvM":
    /*!*********************************************************************!*\
      !*** ./src/app/pages/product-catalog/product-catalog.component.css ***!
      \*********************************************************************/

    /*! exports provided: default */

    /***/
    function rvM(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".main-content {\n    padding: 0 30px 30px;\n    min-height: calc(100vh - 123px);\n    margin-top: 93px;\n}\n\n.row {\n    display: flex;\n    flex-wrap: wrap;\n    margin-right: -50px;\n    margin-left: -50px;\n}\n\n.col-md-12 {\n    flex: 0 0 100%;\n    max-width: 100%;\n}\n\n.card {\n    border-radius: 12px;\n    /* box-shadow: 0 6px 10px -4px rgb(0 0 0 / 15%); */\n    background-color: #fff;\n    /* color: #252422; */\n    margin-bottom: 20px;\n    position: relative;\n    border: 0;\n    transition: transform .3s cubic-bezier(.34,2,.6,1),box-shadow .2s ease;\n}\n\n.card {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    word-wrap: break-word;\n    background-clip: border-box;\n    /* width: 100%;\n    height: 238%; */\n}\n\n.card .card-header:not([data-background-color]) {\n    background-color: transparent;\n}\n\n.card .card-header {\n    padding: 15px 15px 0;\n    border: 0;\n}\n\n.card-header:first-child {\n    border-radius: calc(0.25rem - 1px) calc(0.25rem - 1px) 0 0;\n}\n\n.card .card-header .card-title {\n    margin-top: 10px;\n}\n\n.card-title {\n    margin-bottom: 0.75rem;\n    float: left;\n}\n\n.h4, h4 {\n    font-size: 1.714em;\n    line-height: 1.45em;\n    margin-top: 30px;\n    margin-bottom: 15px;\n}\n\n.Add-items {\n    float: right;\n    background-color: #ed1c24!important;\n}\n\n.card .card-body {\n    padding: 15px 15px 10px;\n}\n\n.table-responsive {\n    overflow: scroll;\n    padding-bottom: 10px;\n}\n\n.table {\n    width: 100%;\n    margin-bottom: 1rem;\n    color: #212529;\n    border-collapse: collapse;\n}\n\n.text-primary, a.text-primary:focus, a.text-primary:hover {\n    color: #fbc658 !important;\n}\n\n.table thead th {\n    vertical-align: bottom;\n    border-bottom: 2px solid #dee2e6;\n}\n\n.table thead th {\n    vertical-align: bottom;\n    border-bottom: 2px solid #dee2e6;\n}\n\n.text-center {\n    text-align: center!important;\n}\n\n.table td, .table th {\n    padding: 0.75rem;\n    border-top: 1px solid #dee2e6;\n}\n\n.text-right {\n    text-align: right!important;\n}\n\n.table>tbody>tr>td {\n    padding: 12px 7px;\n    vertical-align: middle;\n}\n\n.table>tbody>tr>td .product-image-width {\n    width:180px;\n    height:auto;\n}\n\n.sidebar[data-active-color=warning] .nav li.active > a {\n    color: #fbc658 !important;\n}\n\n.toggle-button {\n    margin: 0 10px;\n    /* color: #f0971b; */\n    /* border: 2px solid #ef961b; */\n    width: 95%;\n    height: 50px;\n    background: #FFFFFF;\n    border: 1px solid #e5e3e0;\n    box-sizing: border-box;\n    /* box-shadow: 0px 0px 4px rgb(0 0 0 / 20%); */\n    border-radius: 6px;\n    margin-bottom: 20px\n  }\n\n.mat-button-toggle-checked {\n      background-color: #4BB543 !important;\n      color: #fff !important;\n  }\n\n.select-option {\n      line-height: 50px !important;\n  }\n\n.mat-button-toggle-group{\n    position: relative;\n    display: grid;\n    flex-direction: row;\n    white-space: nowrap;\n    overflow: hidden;\n    /* border-radius: 2px;\n    -webkit-tap-highlight-color: transparent; */\n    border: none !important;\n  }\n\n.mat-typography p {\n    margin: 0 0 0px !important;\n  }\n\n.button:focus {\n    outline: none;\n    box-shadow: none;\n  }\n\n.card-header{\n    display: flex;\n    justify-content: space-between;\n  }\n\n.dot {\n    font-size: 40px;\n    margin-top: 40px;\n    /* height: 50px;\n    width: 50px;\n    background-color: #bbb;\n    border-radius: 50%;\n    display: inline-block;\n    color: black; */\n  }\n\n#result{\n    display: none;\n    background-color: #ff9800 !important;\n  }\n\n#next{\n    display: none;\n    background-color: #2196f3 !important;\n  }\n\n#question{\n    display: none !important;\n  }\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvcHJvZHVjdC1jYXRhbG9nL3Byb2R1Y3QtY2F0YWxvZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksb0JBQW9CO0lBQ3BCLCtCQUErQjtJQUMvQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsZUFBZTtJQUNmLG1CQUFtQjtJQUNuQixrQkFBa0I7QUFDdEI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsZUFBZTtBQUNuQjs7QUFFQTtJQUNJLG1CQUFtQjtJQUNuQixrREFBa0Q7SUFDbEQsc0JBQXNCO0lBQ3RCLG9CQUFvQjtJQUNwQixtQkFBbUI7SUFDbkIsa0JBQWtCO0lBQ2xCLFNBQVM7SUFFVCxzRUFBc0U7QUFFMUU7O0FBRUE7SUFDSSxhQUFhO0lBQ2Isc0JBQXNCO0lBQ3RCLFlBQVk7SUFDWixxQkFBcUI7SUFDckIsMkJBQTJCO0lBQzNCO21CQUNlO0FBQ25COztBQUVBO0lBQ0ksNkJBQTZCO0FBQ2pDOztBQUVBO0lBQ0ksb0JBQW9CO0lBQ3BCLFNBQVM7QUFDYjs7QUFFQTtJQUNJLDBEQUEwRDtBQUM5RDs7QUFFQTtJQUNJLGdCQUFnQjtBQUNwQjs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixXQUFXO0FBQ2Y7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsbUJBQW1CO0lBQ25CLGdCQUFnQjtJQUNoQixtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSxZQUFZO0lBQ1osbUNBQW1DO0FBQ3ZDOztBQUVBO0lBQ0ksdUJBQXVCO0FBQzNCOztBQUVBO0lBQ0ksZ0JBQWdCO0lBQ2hCLG9CQUFvQjtBQUN4Qjs7QUFFQTtJQUNJLFdBQVc7SUFDWCxtQkFBbUI7SUFDbkIsY0FBYztJQUNkLHlCQUF5QjtBQUM3Qjs7QUFFQTtJQUNJLHlCQUF5QjtBQUM3Qjs7QUFFQTtJQUNJLHNCQUFzQjtJQUN0QixnQ0FBZ0M7QUFDcEM7O0FBRUE7SUFDSSxzQkFBc0I7SUFDdEIsZ0NBQWdDO0FBQ3BDOztBQUVBO0lBQ0ksNEJBQTRCO0FBQ2hDOztBQUVBO0lBQ0ksZ0JBQWdCO0lBQ2hCLDZCQUE2QjtBQUNqQzs7QUFFQTtJQUNJLDJCQUEyQjtBQUMvQjs7QUFFQTtJQUNJLGlCQUFpQjtJQUNqQixzQkFBc0I7QUFDMUI7O0FBRUE7SUFDSSxXQUFXO0lBQ1gsV0FBVztBQUNmOztBQUVBO0lBQ0kseUJBQXlCO0FBQzdCOztBQUVBO0lBQ0ksY0FBYztJQUNkLG9CQUFvQjtJQUNwQiwrQkFBK0I7SUFDL0IsVUFBVTtJQUNWLFlBQVk7SUFDWixtQkFBbUI7SUFDbkIseUJBQXlCO0lBQ3pCLHNCQUFzQjtJQUN0Qiw4Q0FBOEM7SUFDOUMsa0JBQWtCO0lBQ2xCO0VBQ0Y7O0FBRUE7TUFDSSxvQ0FBb0M7TUFDcEMsc0JBQXNCO0VBQzFCOztBQUVBO01BQ0ksNEJBQTRCO0VBQ2hDOztBQUVBO0lBQ0Usa0JBQWtCO0lBQ2xCLGFBQWE7SUFDYixtQkFBbUI7SUFDbkIsbUJBQW1CO0lBQ25CLGdCQUFnQjtJQUNoQjsrQ0FDMkM7SUFDM0MsdUJBQXVCO0VBQ3pCOztBQUVBO0lBQ0UsMEJBQTBCO0VBQzVCOztBQUVBO0lBQ0UsYUFBYTtJQUNiLGdCQUFnQjtFQUNsQjs7QUFFQTtJQUNFLGFBQWE7SUFDYiw4QkFBOEI7RUFDaEM7O0FBRUE7SUFDRSxlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCOzs7OzttQkFLZTtFQUNqQjs7QUFFQTtJQUNFLGFBQWE7SUFDYixvQ0FBb0M7RUFDdEM7O0FBRUE7SUFDRSxhQUFhO0lBQ2Isb0NBQW9DO0VBQ3RDOztBQUVBO0lBQ0Usd0JBQXdCO0VBQzFCIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvcHJvZHVjdC1jYXRhbG9nL3Byb2R1Y3QtY2F0YWxvZy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLm1haW4tY29udGVudCB7XG4gICAgcGFkZGluZzogMCAzMHB4IDMwcHg7XG4gICAgbWluLWhlaWdodDogY2FsYygxMDB2aCAtIDEyM3B4KTtcbiAgICBtYXJnaW4tdG9wOiA5M3B4O1xufVxuXG4ucm93IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBtYXJnaW4tcmlnaHQ6IC01MHB4O1xuICAgIG1hcmdpbi1sZWZ0OiAtNTBweDtcbn1cblxuLmNvbC1tZC0xMiB7XG4gICAgZmxleDogMCAwIDEwMCU7XG4gICAgbWF4LXdpZHRoOiAxMDAlO1xufVxuXG4uY2FyZCB7XG4gICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICAvKiBib3gtc2hhZG93OiAwIDZweCAxMHB4IC00cHggcmdiKDAgMCAwIC8gMTUlKTsgKi9cbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICAgIC8qIGNvbG9yOiAjMjUyNDIyOyAqL1xuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGJvcmRlcjogMDtcbiAgICB0cmFuc2l0aW9uOiBib3gtc2hhZG93IC4ycyBlYXNlLC13ZWJraXQtdHJhbnNmb3JtIC4zcyBjdWJpYy1iZXppZXIoLjM0LDIsLjYsMSk7XG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4zcyBjdWJpYy1iZXppZXIoLjM0LDIsLjYsMSksYm94LXNoYWRvdyAuMnMgZWFzZTtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGN1YmljLWJlemllciguMzQsMiwuNiwxKSxib3gtc2hhZG93IC4ycyBlYXNlLC13ZWJraXQtdHJhbnNmb3JtIC4zcyBjdWJpYy1iZXppZXIoLjM0LDIsLjYsMSk7XG59XG5cbi5jYXJkIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgbWluLXdpZHRoOiAwO1xuICAgIHdvcmQtd3JhcDogYnJlYWstd29yZDtcbiAgICBiYWNrZ3JvdW5kLWNsaXA6IGJvcmRlci1ib3g7XG4gICAgLyogd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAyMzglOyAqL1xufVxuXG4uY2FyZCAuY2FyZC1oZWFkZXI6bm90KFtkYXRhLWJhY2tncm91bmQtY29sb3JdKSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG59XG5cbi5jYXJkIC5jYXJkLWhlYWRlciB7XG4gICAgcGFkZGluZzogMTVweCAxNXB4IDA7XG4gICAgYm9yZGVyOiAwO1xufVxuXG4uY2FyZC1oZWFkZXI6Zmlyc3QtY2hpbGQge1xuICAgIGJvcmRlci1yYWRpdXM6IGNhbGMoMC4yNXJlbSAtIDFweCkgY2FsYygwLjI1cmVtIC0gMXB4KSAwIDA7XG59XG5cbi5jYXJkIC5jYXJkLWhlYWRlciAuY2FyZC10aXRsZSB7XG4gICAgbWFyZ2luLXRvcDogMTBweDtcbn1cblxuLmNhcmQtdGl0bGUge1xuICAgIG1hcmdpbi1ib3R0b206IDAuNzVyZW07XG4gICAgZmxvYXQ6IGxlZnQ7XG59XG5cbi5oNCwgaDQge1xuICAgIGZvbnQtc2l6ZTogMS43MTRlbTtcbiAgICBsaW5lLWhlaWdodDogMS40NWVtO1xuICAgIG1hcmdpbi10b3A6IDMwcHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMTVweDtcbn1cblxuLkFkZC1pdGVtcyB7XG4gICAgZmxvYXQ6IHJpZ2h0O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNlZDFjMjQhaW1wb3J0YW50O1xufVxuXG4uY2FyZCAuY2FyZC1ib2R5IHtcbiAgICBwYWRkaW5nOiAxNXB4IDE1cHggMTBweDtcbn1cblxuLnRhYmxlLXJlc3BvbnNpdmUge1xuICAgIG92ZXJmbG93OiBzY3JvbGw7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG59XG5cbi50YWJsZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgbWFyZ2luLWJvdHRvbTogMXJlbTtcbiAgICBjb2xvcjogIzIxMjUyOTtcbiAgICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xufVxuXG4udGV4dC1wcmltYXJ5LCBhLnRleHQtcHJpbWFyeTpmb2N1cywgYS50ZXh0LXByaW1hcnk6aG92ZXIge1xuICAgIGNvbG9yOiAjZmJjNjU4ICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0aGVhZCB0aCB7XG4gICAgdmVydGljYWwtYWxpZ246IGJvdHRvbTtcbiAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgI2RlZTJlNjtcbn1cblxuLnRhYmxlIHRoZWFkIHRoIHtcbiAgICB2ZXJ0aWNhbC1hbGlnbjogYm90dG9tO1xuICAgIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAjZGVlMmU2O1xufVxuXG4udGV4dC1jZW50ZXIge1xuICAgIHRleHQtYWxpZ246IGNlbnRlciFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0ZCwgLnRhYmxlIHRoIHtcbiAgICBwYWRkaW5nOiAwLjc1cmVtO1xuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZGVlMmU2O1xufVxuXG4udGV4dC1yaWdodCB7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQhaW1wb3J0YW50O1xufVxuXG4udGFibGU+dGJvZHk+dHI+dGQge1xuICAgIHBhZGRpbmc6IDEycHggN3B4O1xuICAgIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG59XG5cbi50YWJsZT50Ym9keT50cj50ZCAucHJvZHVjdC1pbWFnZS13aWR0aCB7XG4gICAgd2lkdGg6MTgwcHg7XG4gICAgaGVpZ2h0OmF1dG87XG59XG5cbi5zaWRlYmFyW2RhdGEtYWN0aXZlLWNvbG9yPXdhcm5pbmddIC5uYXYgbGkuYWN0aXZlID4gYSB7XG4gICAgY29sb3I6ICNmYmM2NTggIWltcG9ydGFudDtcbn1cblxuLnRvZ2dsZS1idXR0b24ge1xuICAgIG1hcmdpbjogMCAxMHB4O1xuICAgIC8qIGNvbG9yOiAjZjA5NzFiOyAqL1xuICAgIC8qIGJvcmRlcjogMnB4IHNvbGlkICNlZjk2MWI7ICovXG4gICAgd2lkdGg6IDk1JTtcbiAgICBoZWlnaHQ6IDUwcHg7XG4gICAgYmFja2dyb3VuZDogI0ZGRkZGRjtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZTVlM2UwO1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgLyogYm94LXNoYWRvdzogMHB4IDBweCA0cHggcmdiKDAgMCAwIC8gMjAlKTsgKi9cbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMjBweFxuICB9XG4gIFxuICAubWF0LWJ1dHRvbi10b2dnbGUtY2hlY2tlZCB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNEJCNTQzICFpbXBvcnRhbnQ7XG4gICAgICBjb2xvcjogI2ZmZiAhaW1wb3J0YW50O1xuICB9XG4gIFxuICAuc2VsZWN0LW9wdGlvbiB7XG4gICAgICBsaW5lLWhlaWdodDogNTBweCAhaW1wb3J0YW50O1xuICB9XG5cbiAgLm1hdC1idXR0b24tdG9nZ2xlLWdyb3Vwe1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIC8qIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgICAtd2Via2l0LXRhcC1oaWdobGlnaHQtY29sb3I6IHRyYW5zcGFyZW50OyAqL1xuICAgIGJvcmRlcjogbm9uZSAhaW1wb3J0YW50O1xuICB9XG5cbiAgLm1hdC10eXBvZ3JhcGh5IHAge1xuICAgIG1hcmdpbjogMCAwIDBweCAhaW1wb3J0YW50O1xuICB9XG5cbiAgLmJ1dHRvbjpmb2N1cyB7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBib3gtc2hhZG93OiBub25lO1xuICB9XG5cbiAgLmNhcmQtaGVhZGVye1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICB9XG5cbiAgLmRvdCB7XG4gICAgZm9udC1zaXplOiA0MHB4O1xuICAgIG1hcmdpbi10b3A6IDQwcHg7XG4gICAgLyogaGVpZ2h0OiA1MHB4O1xuICAgIHdpZHRoOiA1MHB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNiYmI7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICBjb2xvcjogYmxhY2s7ICovXG4gIH1cblxuICAjcmVzdWx0e1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmOTgwMCAhaW1wb3J0YW50O1xuICB9XG5cbiAgI25leHR7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjE5NmYzICFpbXBvcnRhbnQ7XG4gIH1cblxuICAjcXVlc3Rpb257XG4gICAgZGlzcGxheTogbm9uZSAhaW1wb3J0YW50O1xuICB9Il19 */";
      /***/
    },

    /***/
    "47Jg":
    /*!**********************************************!*\
      !*** ./src/app/sidebar/sidebar.component.ts ***!
      \**********************************************/

    /*! exports provided: ROUTES, SidebarComponent */

    /***/
    function Jg(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ROUTES", function () {
        return ROUTES;
      });
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "SidebarComponent", function () {
        return SidebarComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_sidebar_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./sidebar.component.html */
      "zvoc");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var ROUTES = [//{ path: '/dashboard',     title: 'Dashboard',         icon:'nc-bank',       class: '', },
        // { path: '/icons',         title: 'Icons',             icon:'nc-diamond',    class: '' },
        // { path: '/maps',          title: 'Maps',              icon:'nc-pin-3',      class: '' },
        // { path: '/notifications', title: 'Notifications',     icon:'nc-bell-55',    class: '' },
        // { path: '/user',          title: 'User Profile',      icon:'nc-single-02',  class: '' },
        // { path: '/table',         title: 'Table List',        icon:'nc-tile-56',    class: '' },
        // { path: '/typography',    title: 'Typography',        icon:'nc-caps-small', class: '' },
        //{ path: '/product-catalog',     title: 'Product-Catalog',         icon:'nc-badge',       class: '' },
        //{ path: '/orders',     title: 'Orders',         icon:'nc-badge',       class: '' },
        //{ path: '/product-Q&A',     title: 'Product-Q&A',     icon:'nc-badge',       class: '' },
        //  { path: '/add-product',     title: 'Add Product',     icon:'nc-badge',       class: '' },
        //  { path: '/view-question',     title: 'View Question',     icon:'nc-badge',       class: '' },
      ];

      var SidebarComponent = /*#__PURE__*/function () {
        function SidebarComponent() {
          _classCallCheck(this, SidebarComponent);

          this.options = {
            multi: false
          };
          this.menus = [{
            dropClass: '',
            urlClass: '',
            name: 'Dashboard',
            iconClass: 'fa fa-tachometer',
            active: false,
            url: '/airtel_trivia_admin/dist/#/dashboard',
            submenu: []
          }, {
            dropClass: '',
            urlClass: '',
            name: 'Users',
            iconClass: 'fa fa-user-circle-o',
            active: false,
            url: '/airtel_trivia_admin/dist/#/users',
            submenu: []
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'School',
            iconClass: 'fa fa-graduation-cap',
            active: false,
            url: '',
            submenu: [{
              name: 'Add School',
              url: '/airtel_trivia_admin/dist/#/add-school'
            }, {
              name: 'View School',
              url: '/airtel_trivia_admin/dist/#/view-school'
            }]
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'Class',
            iconClass: 'fa fa-graduation-cap',
            active: false,
            url: '',
            submenu: [{
              name: 'Add Class',
              url: '/airtel_trivia_admin/dist/#/add-class'
            }, {
              name: 'View Class',
              url: '/airtel_trivia_admin/dist/#/view-class'
            }]
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'Category',
            iconClass: 'fa fa-indent',
            active: false,
            url: '',
            submenu: [{
              name: 'Add Category',
              url: '/airtel_trivia_admin/dist/#/add-category'
            }, {
              name: 'View Category',
              url: '/airtel_trivia_admin/dist/#/view-category'
            }]
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'Question & Answer',
            iconClass: 'fa fa-question-circle',
            active: false,
            url: '',
            submenu: [{
              name: 'Add Q&A',
              url: '/airtel_trivia_admin/dist/#/add-que'
            }, {
              name: 'View Q&A',
              url: '/airtel_trivia_admin/dist/#/view-question'
            }]
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'Campaign',
            iconClass: 'fa fa-indent',
            active: false,
            url: '',
            submenu: [{
              name: 'Add Campaign',
              url: '/airtel_trivia_admin/dist/#/add-campaign'
            }, {
              name: 'View Campaign',
              url: '/airtel_trivia_admin/dist/#/view-campaign'
            }]
          }, {
            dropClass: 'fa fa-chevron-down',
            urlClass: 'hideurl',
            name: 'Campaign Question',
            iconClass: 'fa fa-question-circle',
            active: false,
            url: '',
            submenu: [{
              name: 'Add Que',
              url: '/airtel_trivia_admin/dist/#/add-que-campaign'
            }, {
              name: 'View Que',
              url: '/airtel_trivia_admin/dist/#/view-que-campaign'
            }]
          }];
        } //public menuItems: any[];


        _createClass(SidebarComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            //  this.menuItems = ROUTES.filter(menuItem => menuItem);
            this.config = this.mergeConfig(this.options);
          } // setAll(event:any) {
          //     var acc = document.getElementsByClassName("accordion");
          //     var i;
          //     for (i = 0; i < acc.length; i++) {
          //     acc[i].addEventListener("click", function() {
          //         this.classList.toggle("active");
          //         var panel = this.nextElementSibling;
          //         if (panel.style.maxHeight) {
          //         panel.style.maxHeight = null;
          //         } else {
          //         panel.style.maxHeight = panel.scrollHeight + "px";
          //         } 
          //     });
          //     }
          // }

        }, {
          key: "mergeConfig",
          value: function mergeConfig(options) {
            // 기본 옵션
            var config = {
              // selector: '#accordion',
              multi: true
            };
            return Object.assign(Object.assign({}, config), options);
          }
        }, {
          key: "toggle",
          value: function toggle(index) {
            if (!this.config.multi) {
              this.menus.filter(function (menu, i) {
                return i !== index && menu.active;
              }).forEach(function (menu) {
                return menu.active = !menu.active;
              });
            } // Menu의 active를 반전


            this.menus[index].active = !this.menus[index].active;
          }
        }]);

        return SidebarComponent;
      }();

      SidebarComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
        selector: 'sidebar-cmp',
        template: _raw_loader_sidebar_component_html__WEBPACK_IMPORTED_MODULE_1__["default"]
      })], SidebarComponent);
      /***/
    },

    /***/
    "4EmC":
    /*!********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-school/update-school.component.html ***!
      \********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function EmC(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update School Details</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>School Name</label>\n                  <input type=\"text\" [ngModel]=\"schoolname\" class=\"form-control\" id=\"schoolname\" name=\"schoolname\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Province</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"province\" id=\"province\" name=\"province\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>District</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"district\" id=\"district\" name=\"district\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>School Code</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"idcode\" id=\"idcode\" name=\"idcode\" ngModel>\n                  </div>\n                </div>\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"commune\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"schoolheadmaster\" id=\"schoolheadmaster\" name=\"schoolheadmaster\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"schoolcontact\" id=\"schoolcontact\" name=\"schoolcontact\" ngModel>\n                  </div>\n                </div>\n              </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update School</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n";
      /***/
    },

    /***/
    "4eiW":
    /*!************************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-campaign/update-campaign.component.html ***!
      \************************************************************************************************************/

    /*! exports provided: default */

    /***/
    function eiW(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update Campaign</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Campaign Code</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_code\" id=\"campaign_code\" name=\"campaign_code\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Campaign Desc</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_desc\" id=\"campaign_desc\" name=\"campaign_desc\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Campaign Status</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_status\" id=\"category_status\" name=\"category_status\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Campaign Date</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"date\" id=\"date\" name=\"date\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update Campaign</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n\n";
      /***/
    },

    /***/
    "4jzR":
    /*!**************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-class/view-class.component.html ***!
      \**************************************************************************************************/

    /*! exports provided: default */

    /***/
    function jzR(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Class Detail</h4>\n                <a routerLink=\"/add-class\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add Class</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">Class Name</th>\n                            <!-- <th class=\"text-center\">Status</th> -->\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let class of response\">\n                                <td class=\"text-center\">{{class.id}}</td>\n                                <td class=\"text-center\">{{class.class_name}}</td>\n                                <!-- <td *ngIf=\"class.class_status == 1\" class=\"text-center\"><span class=\"badge bg-success\">{{class.class_status}}</span></td>\n                                <td *ngIf=\"class.class_status == 0\" class=\"text-center\"><span class=\"badge bg-danger\">{{class.class_status}}</span></td> -->\n                                <td class=\"text-center\">\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-class/' +class.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"classDelete(class.id)\">Delete</button> \n                                </td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n\n\n\n";
      /***/
    },

    /***/
    "4zm/":
    /*!*************************************************************!*\
      !*** ./src/app/pages/add-product/add-product.component.css ***!
      \*************************************************************/

    /*! exports provided: default */

    /***/
    function zm(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".addform-section {\n    padding-left:30px;\n    padding-right: 30px;\n}\n\n.row1 {\n    margin-left: 0px !important;\n}\n\n.upload-image {\n    border: 1px solid #d6d5d5;\n    border-radius: 4px;\n    padding-left: 10px;\n    background-color: #eeeeee;\n}\n\n.row2 {\n    margin-left:1px !important;\n}\n\n.product-select {\n    width:100%;\n    height: 40px;\n    border:1px solid #d6d5d5;\n    border-radius: 4px;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvYWRkLXByb2R1Y3QvYWRkLXByb2R1Y3QuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGlCQUFpQjtJQUNqQixtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSwyQkFBMkI7QUFDL0I7O0FBR0E7SUFDSSx5QkFBeUI7SUFDekIsa0JBQWtCO0lBQ2xCLGtCQUFrQjtJQUNsQix5QkFBeUI7QUFDN0I7O0FBRUE7SUFDSSwwQkFBMEI7QUFDOUI7O0FBRUE7SUFDSSxVQUFVO0lBQ1YsWUFBWTtJQUNaLHdCQUF3QjtJQUN4QixrQkFBa0I7QUFDdEIiLCJmaWxlIjoic3JjL2FwcC9wYWdlcy9hZGQtcHJvZHVjdC9hZGQtcHJvZHVjdC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmFkZGZvcm0tc2VjdGlvbiB7XG4gICAgcGFkZGluZy1sZWZ0OjMwcHg7XG4gICAgcGFkZGluZy1yaWdodDogMzBweDtcbn1cblxuLnJvdzEge1xuICAgIG1hcmdpbi1sZWZ0OiAwcHggIWltcG9ydGFudDtcbn1cblxuXG4udXBsb2FkLWltYWdlIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZDZkNWQ1O1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgICBwYWRkaW5nLWxlZnQ6IDEwcHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2VlZWVlZTtcbn1cblxuLnJvdzIge1xuICAgIG1hcmdpbi1sZWZ0OjFweCAhaW1wb3J0YW50O1xufVxuXG4ucHJvZHVjdC1zZWxlY3Qge1xuICAgIHdpZHRoOjEwMCU7XG4gICAgaGVpZ2h0OiA0MHB4O1xuICAgIGJvcmRlcjoxcHggc29saWQgI2Q2ZDVkNTtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG59XG5cbiJdfQ== */";
      /***/
    },

    /***/
    "550G":
    /*!*****************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/fixedplugin/fixedplugin.component.html ***!
      \*****************************************************************************************************/

    /*! exports provided: default */

    /***/
    function G(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"fixed-plugin\">\n    <div class=\"show-dropdown\" ngbDropdown>\n        <a href=\"javascript:void(0)\" ngbDropdownToggle id=\"dropdownConfig\">\n          <i class=\"fa fa-cog fa-2x\"> </i>\n        </a>\n        <ul class=\"\" ngbDropdownMenu aria-labelledby=\"dropdownConfig\">\n            <li class=\"header-title\">Sidebar Background</li>\n            <li class=\"adjustments-line text-center\">\n                <a href=\"javascript:void(0)\" class=\"switch-trigger background-color\">\n                    <span class=\"badge filter badge-light active\" [ngClass]=\"{'active':sidebarColor==='white'}\" (click)=\"changeSidebarColor('white')\"></span>\n                    <span class=\"badge filter badge-dark\" [ngClass]=\"{'active':sidebarColor==='black'}\" (click)=\"changeSidebarColor('black')\"></span>\n                </a>\n            </li>\n\n\t          <li class=\"header-title\">Sidebar Active Color</li>\n            <li class=\"adjustments-line text-center\">\n                <a href=\"javascript:void(0)\" class=\"switch-trigger active-color\">\n                    <span class=\"badge filter badge-primary\" [ngClass]=\"{'active':sidebarActiveColor==='primary'}\" (click)=\"changeSidebarActiveColor('primary')\"></span>\n                    <span class=\"badge filter badge-info\" [ngClass]=\"{'active':sidebarActiveColor==='info'}\" (click)=\"changeSidebarActiveColor('info')\"></span>\n                    <span class=\"badge filter badge-success\" [ngClass]=\"{'active':sidebarActiveColor==='success'}\" (click)=\"changeSidebarActiveColor('success')\"></span>\n                    <span class=\"badge filter badge-warning\" [ngClass]=\"{'active':sidebarActiveColor==='warning'}\" (click)=\"changeSidebarActiveColor('warning')\"></span>\n                    <span class=\"badge filter badge-danger active\" [ngClass]=\"{'active':sidebarActiveColor==='danger'}\" (click)=\"changeSidebarActiveColor('danger')\"></span>\n                </a>\n            </li>\n\n        </ul>\n    </div>\n</div>\n";
      /***/
    },

    /***/
    "5My1":
    /*!**********************************************************!*\
      !*** ./src/app/shared/fixedplugin/fixedplugin.module.ts ***!
      \**********************************************************/

    /*! exports provided: FixedPluginModule */

    /***/
    function My1(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "FixedPluginModule", function () {
        return FixedPluginModule;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var _fixedplugin_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./fixedplugin.component */
      "Pqk8");
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      "1kSV");

      var FixedPluginModule = /*#__PURE__*/_createClass(function FixedPluginModule() {
        _classCallCheck(this, FixedPluginModule);
      });

      FixedPluginModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbModule"]],
        declarations: [_fixedplugin_component__WEBPACK_IMPORTED_MODULE_4__["FixedPluginComponent"]],
        exports: [_fixedplugin_component__WEBPACK_IMPORTED_MODULE_4__["FixedPluginComponent"]]
      })], FixedPluginModule);
      /***/
    },

    /***/
    "5uNI":
    /*!*****************************************************************!*\
      !*** ./src/app/pages/update-school/update-school.component.css ***!
      \*****************************************************************/

    /*! exports provided: default */

    /***/
    function uNI(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1zY2hvb2wvdXBkYXRlLXNjaG9vbC5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "68Pe":
    /*!**************************************************!*\
      !*** ./src/app/pages/school/school.component.ts ***!
      \**************************************************/

    /*! exports provided: SchoolComponent */

    /***/
    function Pe(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "SchoolComponent", function () {
        return SchoolComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_school_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./school.component.html */
      "L11h");
      /* harmony import */


      var _school_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./school.component.css */
      "R+ha");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);

      var SchoolComponent = /*#__PURE__*/function () {
        function SchoolComponent(http) {
          _classCallCheck(this, SchoolComponent);

          this.http = http;
        }

        _createClass(SchoolComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            if (data.schoolname != '' && data.schoolheadmaster != '' && data.schoolcontact != '' && data.province != '' && data.idcode != '' && data.district != '' && data.commune != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/school/register', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return SchoolComponent;
      }();

      SchoolComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      SchoolComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-school',
        template: _raw_loader_school_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_school_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], SchoolComponent);
      /***/
    },

    /***/
    "8Apr":
    /*!****************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/class/class.component.html ***!
      \****************************************************************************************/

    /*! exports provided: default */

    /***/
    function Apr(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Add Class</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Class Name</label>\n                  <input type=\"text\" class=\"form-control\" id=\"class_name\" name=\"class_name\" ngModel>\n                </div>\n              </div>\n            </div>\n            <!-- <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Province</label>\n                  <input type=\"text\" class=\"form-control\" id=\"province\" name=\"province\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>District</label>\n                  <input type=\"text\" class=\"form-control\" id=\"district\" name=\"district\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"head_master\" name=\"head_master\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"school_contact\" name=\"school_contact\" ngModel>\n                  </div>\n                </div>\n              </div> -->\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Add Class</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n\n";
      /***/
    },

    /***/
    "9Ntq":
    /*!**********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-questions/view-questions.component.html ***!
      \**********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function Ntq(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Question Detail</h4>\n                <a routerLink=\"/add-que\"><button type=\"button\" class=\"btn btn-warning Add-items\">Add Question</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">Quiz Code</th>\n                            <th class=\"text-center\">Question</th>\n                            <th class=\"text-center\">Option1</th>\n                            <th class=\"text-center\">Option2</th>\n                            <th class=\"text-center\">Option3</th>\n                            <th class=\"text-center\">Option4</th>\n                            <th class=\"text-center\">Answer</th>\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let question of response\">\n                                <td class=\"text-center\">{{question.id}}</td>\n                                <td class=\"text-center\">{{question.quiz_code}}</td>\n                                <td class=\"text-center\">{{question.quiz_question}}</td>\n                                <td class=\"text-center\">{{question.quiz_value1}}</td>\n                                <td class=\"text-center\">{{question.quiz_value2}}</td>\n                                <td class=\"text-center\">{{question.quiz_value3}}</td>\n                                <td class=\"text-center\">{{question.quiz_value4}}</td>\n                                <td class=\"text-center\">{{question.answer_value}}</td>\n                                <td class=\"text-center\">\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-que/' +question.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"quizDelete(question.id)\">Delete</button> \n                                </td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n";
      /***/
    },

    /***/
    "9RQb":
    /*!*****************************************************************!*\
      !*** ./src/app/pages/view-campaign/view-campaign.component.css ***!
      \*****************************************************************/

    /*! exports provided: default */

    /***/
    function RQb(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".card-header{\n    display: flex;\n    justify-content: space-between;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1jYW1wYWlnbi92aWV3LWNhbXBhaWduLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxhQUFhO0lBQ2IsOEJBQThCO0FBQ2xDIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvdmlldy1jYW1wYWlnbi92aWV3LWNhbXBhaWduLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY2FyZC1oZWFkZXJ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59Il19 */";
      /***/
    },

    /***/
    "A3xY":
    /*!***********************************!*\
      !*** ./src/app/app.component.css ***!
      \***********************************/

    /*! exports provided: default */

    /***/
    function A3xY(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "AK6u":
    /*!********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/layouts/admin-layout/admin-layout.component.html ***!
      \********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function AK6u(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"wrapper\">\n    <div class=\"sidebar\" data-color=\"white\" data-active-color=\"danger\">\n        <sidebar-cmp></sidebar-cmp>\n    </div>\n    <div class=\"main-panel\">\n        <navbar-cmp></navbar-cmp>\n        <div class=\"content\">\n            <router-outlet></router-outlet>\n        </div>\n        <!-- <footer-cmp></footer-cmp> -->\n    </div>\n</div>\n<!-- <fixedplugin-cmp></fixedplugin-cmp> -->\n";
      /***/
    },

    /***/
    "Ag98":
    /*!************************************************!*\
      !*** ./src/app/pages/users/users.component.ts ***!
      \************************************************/

    /*! exports provided: UsersComponent */

    /***/
    function Ag98(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UsersComponent", function () {
        return UsersComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_users_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./users.component.html */
      "plWm");
      /* harmony import */


      var _users_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./users.component.css */
      "/VFF");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var app_sidebar_user_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! app/sidebar/user.service */
      "LhLZ");

      var UsersComponent = /*#__PURE__*/function () {
        function UsersComponent(user, http) {
          _classCallCheck(this, UsersComponent);

          this.user = user;
          this.http = http;
          this.response = []; //   this.user.getUser().subscribe(data => {
          //     console.log(data);
          //     // const productApiResp = data as ProductApiResp
          //     // this.response=productApiResp.products
          //     // console.log(this.response);
          //  }
        }

        _createClass(UsersComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this5 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getregister').subscribe(function (result) {
              console.log(result); //this.response = JSON.stringify(result);

              _this5.response = result; //console.log(this.response);
              // const userApiResp = result as UserApiResp
              // this.response=userApiResp.data
              // console.log(this.response);
            });
          }
        }]);

        return UsersComponent;
      }();

      UsersComponent.ctorParameters = function () {
        return [{
          type: app_sidebar_user_service__WEBPACK_IMPORTED_MODULE_6__["UserService"]
        }, {
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      UsersComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-users',
        template: _raw_loader_users_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_users_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [app_sidebar_user_service__WEBPACK_IMPORTED_MODULE_6__["UserService"], _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], UsersComponent);
      /***/
    },

    /***/
    "AytR":
    /*!*****************************************!*\
      !*** ./src/environments/environment.ts ***!
      \*****************************************/

    /*! exports provided: environment */

    /***/
    function AytR(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "environment", function () {
        return environment;
      }); // The file contents for the current environment will overwrite these during build.
      // The build system defaults to the dev environment which uses `environment.ts`, but if you do
      // `ng build --env=prod` then `environment.prod.ts` will be used instead.
      // The list of which env maps to which file can be found in `.angular-cli.json`.


      var environment = {
        production: false,
        baseUrl: 'http://150.242.74.155:3006/api/v1'
      };
      /***/
    },

    /***/
    "C0BM":
    /*!**************************************************!*\
      !*** ./src/app/pages/dialog/dialog.component.ts ***!
      \**************************************************/

    /*! exports provided: DialogComponent */

    /***/
    function C0BM(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "DialogComponent", function () {
        return DialogComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_dialog_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./dialog.component.html */
      "uAkj");
      /* harmony import */


      var _dialog_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./dialog.component.css */
      "dASM");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");

      var DialogComponent = /*#__PURE__*/function () {
        function DialogComponent(dialog) {
          _classCallCheck(this, DialogComponent);

          this.dialog = dialog;
        }

        _createClass(DialogComponent, [{
          key: "openDialog",
          value: function openDialog(enterAnimationDuration, exitAnimationDuration) {// this.dialog.open(DialogAnimationsExampleDialog, {
            //   width: '250px',
            //   enterAnimationDuration,
            //   exitAnimationDuration,
            // });
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return DialogComponent;
      }();

      DialogComponent.ctorParameters = function () {
        return [{
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"]
        }];
      };

      DialogComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-dialog',
        template: _raw_loader_dialog_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_dialog_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"]])], DialogComponent);
      /***/
    },

    /***/
    "CpO+":
    /*!************************************************!*\
      !*** ./src/app/shared/navbar/navbar.module.ts ***!
      \************************************************/

    /*! exports provided: NavbarModule */

    /***/
    function CpO(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "NavbarModule", function () {
        return NavbarModule;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var _navbar_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./navbar.component */
      "EtQq");
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      "1kSV");

      var NavbarModule = /*#__PURE__*/_createClass(function NavbarModule() {
        _classCallCheck(this, NavbarModule);
      });

      NavbarModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"], _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbModule"]],
        declarations: [_navbar_component__WEBPACK_IMPORTED_MODULE_4__["NavbarComponent"]],
        exports: [_navbar_component__WEBPACK_IMPORTED_MODULE_4__["NavbarComponent"]]
      })], NavbarModule);
      /***/
    },

    /***/
    "D8EZ":
    /*!************************************************!*\
      !*** ./src/app/pages/login/login.component.ts ***!
      \************************************************/

    /*! exports provided: LoginComponent */

    /***/
    function D8EZ(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "LoginComponent", function () {
        return LoginComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_login_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./login.component.html */
      "ywSW");
      /* harmony import */


      var _login_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./login.component.css */
      "pG9d");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var LoginComponent = /*#__PURE__*/function () {
        function LoginComponent() {
          _classCallCheck(this, LoginComponent);
        }

        _createClass(LoginComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return LoginComponent;
      }();

      LoginComponent.ctorParameters = function () {
        return [];
      };

      LoginComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-login',
        template: _raw_loader_login_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_login_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], LoginComponent);
      /***/
    },

    /***/
    "EtQq":
    /*!***************************************************!*\
      !*** ./src/app/shared/navbar/navbar.component.ts ***!
      \***************************************************/

    /*! exports provided: NavbarComponent */

    /***/
    function EtQq(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "NavbarComponent", function () {
        return NavbarComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_navbar_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./navbar.component.html */
      "zRkE");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _sidebar_sidebar_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../sidebar/sidebar.component */
      "47Jg");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var NavbarComponent = /*#__PURE__*/function () {
        function NavbarComponent(location, renderer, element, router) {
          _classCallCheck(this, NavbarComponent);

          this.renderer = renderer;
          this.element = element;
          this.router = router;
          this.isCollapsed = true;
          this.location = location;
          this.nativeElement = element.nativeElement;
          this.sidebarVisible = false;
        }

        _createClass(NavbarComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this6 = this;

            this.listTitles = _sidebar_sidebar_component__WEBPACK_IMPORTED_MODULE_3__["ROUTES"].filter(function (listTitle) {
              return listTitle;
            });
            var navbar = this.element.nativeElement;
            this.toggleButton = navbar.getElementsByClassName('navbar-toggle')[0];
            this.router.events.subscribe(function (event) {
              _this6.sidebarClose();
            });
          }
        }, {
          key: "getTitle",
          value: function getTitle() {
            var titlee = this.location.prepareExternalUrl(this.location.path());

            if (titlee.charAt(0) === '#') {
              titlee = titlee.slice(1);
            }

            for (var item = 0; item < this.listTitles.length; item++) {
              if (this.listTitles[item].path === titlee) {
                return this.listTitles[item].title;
              }
            }

            return 'Dashboard';
          }
        }, {
          key: "sidebarToggle",
          value: function sidebarToggle() {
            if (this.sidebarVisible === false) {
              this.sidebarOpen();
            } else {
              this.sidebarClose();
            }
          }
        }, {
          key: "sidebarOpen",
          value: function sidebarOpen() {
            var toggleButton = this.toggleButton;
            var html = document.getElementsByTagName('html')[0];
            var mainPanel = document.getElementsByClassName('main-panel')[0];
            setTimeout(function () {
              toggleButton.classList.add('toggled');
            }, 500);
            html.classList.add('nav-open');

            if (window.innerWidth < 991) {
              mainPanel.style.position = 'fixed';
            }

            this.sidebarVisible = true;
          }
        }, {
          key: "sidebarClose",
          value: function sidebarClose() {
            var html = document.getElementsByTagName('html')[0];
            var mainPanel = document.getElementsByClassName('main-panel')[0];

            if (window.innerWidth < 991) {
              setTimeout(function () {
                mainPanel.style.position = '';
              }, 500);
            }

            this.toggleButton.classList.remove('toggled');
            this.sidebarVisible = false;
            html.classList.remove('nav-open');
          }
        }, {
          key: "collapse",
          value: function collapse() {
            this.isCollapsed = !this.isCollapsed;
            var navbar = document.getElementsByTagName('nav')[0];
            console.log(navbar);

            if (!this.isCollapsed) {
              navbar.classList.remove('navbar-transparent');
              navbar.classList.add('bg-white');
            } else {
              navbar.classList.add('navbar-transparent');
              navbar.classList.remove('bg-white');
            }
          }
        }]);

        return NavbarComponent;
      }();

      NavbarComponent.ctorParameters = function () {
        return [{
          type: _angular_common__WEBPACK_IMPORTED_MODULE_5__["Location"]
        }, {
          type: _angular_core__WEBPACK_IMPORTED_MODULE_2__["Renderer2"]
        }, {
          type: _angular_core__WEBPACK_IMPORTED_MODULE_2__["ElementRef"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"]
        }];
      };

      NavbarComponent.propDecorators = {
        button: [{
          type: _angular_core__WEBPACK_IMPORTED_MODULE_2__["ViewChild"],
          args: ["navbar-cmp", {
            "static": false
          }]
        }]
      };
      NavbarComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
        selector: 'navbar-cmp',
        template: _raw_loader_navbar_component_html__WEBPACK_IMPORTED_MODULE_1__["default"]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common__WEBPACK_IMPORTED_MODULE_5__["Location"], _angular_core__WEBPACK_IMPORTED_MODULE_2__["Renderer2"], _angular_core__WEBPACK_IMPORTED_MODULE_2__["ElementRef"], _angular_router__WEBPACK_IMPORTED_MODULE_4__["Router"]])], NavbarComponent);
      /***/
    },

    /***/
    "F8Yp":
    /*!*************************************************!*\
      !*** ./src/app/pages/class/class.component.css ***!
      \*************************************************/

    /*! exports provided: default */

    /***/
    function F8Yp(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2NsYXNzL2NsYXNzLmNvbXBvbmVudC5jc3MifQ== */";
      /***/
    },

    /***/
    "GPG4":
    /*!******************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/que-campaign/que-campaign.component.html ***!
      \******************************************************************************************************/

    /*! exports provided: default */

    /***/
    function GPG4(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n  <div class=\"col-md-12\">\n    <div class=\"card card-user\">\n      <div class=\"card-header\">\n        <h5 class=\"card-title\">Add Campaign Questions and Answer</h5>\n      </div>\n      <div class=\"card-body\">\n        <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n          <div class=\"row\">\n            <div class=\"col-md-12\">\n              <div class=\"form-group\">\n                <label>Quiz Code</label>\n                <!-- <input type=\"text\" class=\"form-control\" id=\"campaign_code\" name=\"campaign_code\" ngModel> -->\n                <select class=\"form-control\" id=\"campaign_code\" name=\"campaign_code\" ngModel>\n                  <option selected disabled>Choose Campaign Code</option>\n                  <option *ngFor=\"let item of campcode;index as i\" value=\"{{item.campaign_code}}\">{{item.campaign_code}}</option>\n              </select>\n              </div>\n            </div>\n          </div>\n          <div class=\"row\">\n            <div class=\"col-md-12\">\n              <div class=\"form-group\">\n                <label>Questions</label>\n                <input type=\"text\" class=\"form-control\" id=\"campaign_question\" name=\"campaign_question\" ngModel>\n              </div>\n            </div>\n          </div>\n          <div class=\"row\">\n            <div class=\"col-md-6\">\n              <div class=\"form-group\">\n                <label>Option 1</label>\n                <input type=\"text\" class=\"form-control\" id=\"campaign_value1\" name=\"campaign_value1\" ngModel>\n              </div>\n            </div>\n            <div class=\"col-md-6\">\n              <div class=\"form-group\">\n                <label>Option 2</label>\n                <input type=\"text\" class=\"form-control\" id=\"campaign_value2\" name=\"campaign_value2\" ngModel>\n              </div>\n            </div>\n          </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 3</label>\n                  <input type=\"text\" class=\"form-control\" id=\"campaign_value3\" name=\"campaign_value3\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 4</label>\n                  <input type=\"text\" class=\"form-control\" id=\"campaign_value4\" name=\"campaign_value4\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Question Type</label>\n                  <input type=\"text\" class=\"form-control\" id=\"campaign_question_type\" name=\"campaign_question_type\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Answer</label>\n                      <select class=\"form-control\" id=\"campaign_answer\" name=\"campaign_answer\" aria-label=\"Default select example\" ngModel>\n                          <option selected disabled>Select Answer</option>\n                          <option value=\"1\">Option 1</option>\n                          <option value=\"2\">Option 2</option>\n                          <option value=\"3\">Option 3</option>\n                          <option value=\"4\">Option 4</option>\n                      </select>\n                  </div>\n              </div>\n              <!-- <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Date</label>\n                    <input class=\"form-control\"  id=\"date\" name=\"date\" matInput [matDatepicker]=\"picker\" ngModel>\n                    <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n                    <mat-datepicker #picker></mat-datepicker>\n                </div>\n            </div> -->\n            </div>\n          <div class=\"row\">\n            <div class=\"update ml-auto mr-auto\">\n              <button type=\"submit\" class=\"btn btn-primary btn-round\">Add Question</button>\n            </div>\n          </div>\n        </form>\n      </div>\n    </div>\n  </div>\n</div>\n\n";
      /***/
    },

    /***/
    "HqPM":
    /*!****************************************************************!*\
      !*** ./src/app/pages/update-school/update-school.component.ts ***!
      \****************************************************************/

    /*! exports provided: UpdateSchoolComponent */

    /***/
    function HqPM(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateSchoolComponent", function () {
        return UpdateSchoolComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_school_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-school.component.html */
      "4EmC");
      /* harmony import */


      var _update_school_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-school.component.css */
      "5uNI");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateSchoolComponent = /*#__PURE__*/function () {
        function UpdateSchoolComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateSchoolComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateSchoolComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this7 = this;

            this.schoolid = this.actRoute.snapshot.params['id'];
            console.log(this.schoolid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/school/getschoolbyid/' + this.schoolid).subscribe(function (result) {
              console.log(result);
              _this7.response = result;
              _this7.schoolname = _this7.response['schoolname'];
              _this7.province = _this7.response['province'];
              _this7.district = _this7.response['district'];
              _this7.idcode = _this7.response['idcode'];
              _this7.commune = _this7.response['commune'];
              _this7.schoolheadmaster = _this7.response['schoolheadmaster'];
              _this7.schoolcontact = _this7.response['schoolcontact'];
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this8 = this;

            if (data.schoolname != '' && data.schoolheadmaster != '' && data.schoolcontact != '' && data.province != '' && data.idcode != '' && data.district != '' && data.commune != '') {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/school/updateregister/' + this.schoolid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this8._location.back();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateSchoolComponent;
      }();

      UpdateSchoolComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateSchoolComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-school',
        template: _raw_loader_update_school_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_school_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateSchoolComponent);
      /***/
    },

    /***/
    "IUjg":
    /*!**************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-que/update-que.component.html ***!
      \**************************************************************************************************/

    /*! exports provided: default */

    /***/
    function IUjg(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update Questions and Answer</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Quiz Code</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_code\" id=\"quiz_code\" name=\"quiz_code\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Questions</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_question\" id=\"quiz_question\" name=\"quiz_question\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 1</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_value1\" id=\"quiz_value1\" name=\"quiz_value1\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 2</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_value2\" id=\"quiz_value2\" name=\"quiz_value2\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 3</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_value3\" id=\"quiz_value3\" name=\"quiz_value3\" ngModel>\n                  </div>\n                </div>\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 4</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"quiz_value4\" id=\"quiz_value4\" name=\"quiz_value4\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                    <div class=\"form-group\">\n                        <label>Answer</label>\n                        <input type=\"text\" class=\"form-control\" [ngModel]=\"answer_value\" id=\"answer_value\" name=\"answer_value\" ngModel>\n                        <!-- <select class=\"form-control\" [ngModel]=\"answer_value\" id=\"answer_value\" name=\"answer_value\" aria-label=\"Default select example\" ngModel>\n                            <option selected disabled>Select Answer</option>\n                            <option value=\"1\">Option 1</option>\n                            <option value=\"2\">Option 2</option>\n                            <option value=\"3\">Option 3</option>\n                            <option value=\"4\">Option 4</option>\n                        </select> -->\n                    </div>\n                </div>\n              </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update Question</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n  \n\n";
      /***/
    },

    /***/
    "Id3b":
    /*!*****************************************!*\
      !*** ./src/app/pages/q/q.component.css ***!
      \*****************************************/

    /*! exports provided: default */

    /***/
    function Id3b(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3EvcS5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "K/qq":
    /*!************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/locations/locations.component.html ***!
      \************************************************************************************************/

    /*! exports provided: default */

    /***/
    function KQq(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<p>locations works!</p>\n";
      /***/
    },

    /***/
    "Kpac":
    /*!********************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/q/q.component.html ***!
      \********************************************************************************/

    /*! exports provided: default */

    /***/
    function Kpac(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<p>q works!</p>\n";
      /***/
    },

    /***/
    "L11h":
    /*!******************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/school/school.component.html ***!
      \******************************************************************************************/

    /*! exports provided: default */

    /***/
    function L11h(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Add School</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>School Name</label>\n                  <input type=\"text\" class=\"form-control\" id=\"schoolname\" name=\"schoolname\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Province</label>\n                  <input type=\"text\" class=\"form-control\" id=\"province\" name=\"province\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>District</label>\n                  <input type=\"text\" class=\"form-control\" id=\"district\" name=\"district\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>School Code</label>\n                    <input type=\"text\" class=\"form-control\" id=\"idcode\" name=\"idcode\" ngModel>\n                  </div>\n                </div>\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"schoolheadmaster\" name=\"schoolheadmaster\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"schoolcontact\" name=\"schoolcontact\" ngModel>\n                  </div>\n                </div>\n              </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Add School</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>";
      /***/
    },

    /***/
    "LhLZ":
    /*!*****************************************!*\
      !*** ./src/app/sidebar/user.service.ts ***!
      \*****************************************/

    /*! exports provided: UserService */

    /***/
    function LhLZ(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UserService", function () {
        return UserService;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../environments/environment */
      "AytR");

      var UserService = /*#__PURE__*/function () {
        function UserService(http) {
          _classCallCheck(this, UserService);

          this.http = http;
        }

        _createClass(UserService, [{
          key: "getUser",
          value: function getUser() {
            var url = _environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].baseUrl + "/user/getregister";
            return this.http.get(url);
          }
        }]);

        return UserService;
      }();

      UserService.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]
        }];
      };

      UserService = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
        providedIn: 'root'
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]])], UserService);
      /***/
    },

    /***/
    "NwO+":
    /*!**********************************************************!*\
      !*** ./src/app/pages/view-class/view-class.component.ts ***!
      \**********************************************************/

    /*! exports provided: ViewClassComponent */

    /***/
    function NwO(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewClassComponent", function () {
        return ViewClassComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_class_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-class.component.html */
      "4jzR");
      /* harmony import */


      var _view_class_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-class.component.css */
      "XFH7");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);

      var ViewClassComponent = /*#__PURE__*/function () {
        function ViewClassComponent(http, dialog) {
          _classCallCheck(this, ViewClassComponent);

          this.http = http;
          this.dialog = dialog;
          this.response = [];
        }

        _createClass(ViewClassComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this9 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/allclasses').subscribe(function (result) {
              console.log(result);
              _this9.response = result;
            });
          }
        }, {
          key: "openDialog",
          value: function openDialog(templateRef) {
            var dialogRef = this.dialog.open(templateRef, {
              disableClose: true,
              width: '548px'
            });
          }
        }, {
          key: "classDelete",
          value: function classDelete(id) {
            var _this10 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this10.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/deleteclasses/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Deleted!", "Your data has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Cancelled", "Your data is safe :)", "error");
              }
            });
          }
        }]);

        return ViewClassComponent;
      }();

      ViewClassComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }];
      };

      ViewClassComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-class',
        template: _raw_loader_view_class_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_class_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]])], ViewClassComponent);
      /***/
    },

    /***/
    "P6kD":
    /*!****************************************************************!*\
      !*** ./src/app/layouts/admin-layout/admin-layout.component.ts ***!
      \****************************************************************/

    /*! exports provided: AdminLayoutComponent */

    /***/
    function P6kD(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "AdminLayoutComponent", function () {
        return AdminLayoutComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_admin_layout_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./admin-layout.component.html */
      "AK6u");
      /* harmony import */


      var _admin_layout_component_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./admin-layout.component.scss */
      "vtrx");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var AdminLayoutComponent = /*#__PURE__*/function () {
        function AdminLayoutComponent() {
          _classCallCheck(this, AdminLayoutComponent);
        }

        _createClass(AdminLayoutComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return AdminLayoutComponent;
      }();

      AdminLayoutComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-admin-layout',
        template: _raw_loader_admin_layout_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_admin_layout_component_scss__WEBPACK_IMPORTED_MODULE_2__["default"]]
      })], AdminLayoutComponent);
      /***/
    },

    /***/
    "PVoq":
    /*!**************************************************************!*\
      !*** ./src/app/pages/que-campaign/que-campaign.component.ts ***!
      \**************************************************************/

    /*! exports provided: QueCampaignComponent */

    /***/
    function PVoq(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "QueCampaignComponent", function () {
        return QueCampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./que-campaign.component.html */
      "GPG4");
      /* harmony import */


      var _que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./que-campaign.component.css */
      "dEHj");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);

      var QueCampaignComponent = /*#__PURE__*/function () {
        function QueCampaignComponent(http) {
          _classCallCheck(this, QueCampaignComponent);

          this.http = http;
        }

        _createClass(QueCampaignComponent, [{
          key: "onSubmit",
          value: function onSubmit(data) {
            //data.date = new Date();
            if (data.campaign_code != '' && data.campaign_question != '' && data.campaign_value1 != '' && data.campaign_value2 != '' && data.campaign_value3 != '' && data.campaign_value4 != '' && data.campaign_answer != '' && data.campaign_question_type != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/question', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this11 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getcampaign').subscribe(function (result) {
              console.log(result);
              _this11.campcode = result;
            });
          }
        }]);

        return QueCampaignComponent;
      }();

      QueCampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      QueCampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-que-campaign',
        template: _raw_loader_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], QueCampaignComponent);
      /***/
    },

    /***/
    "Pqk8":
    /*!*************************************************************!*\
      !*** ./src/app/shared/fixedplugin/fixedplugin.component.ts ***!
      \*************************************************************/

    /*! exports provided: FixedPluginComponent */

    /***/
    function Pqk8(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "FixedPluginComponent", function () {
        return FixedPluginComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_fixedplugin_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./fixedplugin.component.html */
      "550G");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var FixedPluginComponent = /*#__PURE__*/function () {
        function FixedPluginComponent() {
          _classCallCheck(this, FixedPluginComponent);

          this.sidebarColor = "white";
          this.sidebarActiveColor = "danger";
          this.state = true;
        }

        _createClass(FixedPluginComponent, [{
          key: "changeSidebarColor",
          value: function changeSidebarColor(color) {
            var sidebar = document.querySelector('.sidebar');
            this.sidebarColor = color;

            if (sidebar != undefined) {
              sidebar.setAttribute('data-color', color);
            }
          }
        }, {
          key: "changeSidebarActiveColor",
          value: function changeSidebarActiveColor(color) {
            var sidebar = document.querySelector('.sidebar');
            this.sidebarActiveColor = color;

            if (sidebar != undefined) {
              sidebar.setAttribute('data-active-color', color);
            }
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return FixedPluginComponent;
      }();

      FixedPluginComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
        selector: 'fixedplugin-cmp',
        template: _raw_loader_fixedplugin_component_html__WEBPACK_IMPORTED_MODULE_1__["default"]
      })], FixedPluginComponent);
      /***/
    },

    /***/
    "Pukg":
    /*!*************************************************************!*\
      !*** ./src/app/pages/view-school/view-school.component.css ***!
      \*************************************************************/

    /*! exports provided: default */

    /***/
    function Pukg(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".card-header{\n    display: flex;\n    justify-content: space-between;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1zY2hvb2wvdmlldy1zY2hvb2wuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGFBQWE7SUFDYiw4QkFBOEI7QUFDbEMiLCJmaWxlIjoic3JjL2FwcC9wYWdlcy92aWV3LXNjaG9vbC92aWV3LXNjaG9vbC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNhcmQtaGVhZGVye1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufSJdfQ== */";
      /***/
    },

    /***/
    "QsTl":
    /*!******************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-class/update-class.component.html ***!
      \******************************************************************************************************/

    /*! exports provided: default */

    /***/
    function QsTl(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update Class</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Class Name</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"class_name\" id=\"class_name\" name=\"class_name\" ngModel>\n                </div>\n              </div>\n            </div>\n             <!-- <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Status</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"class_status\" id=\"class_status\" name=\"class_status\" ngModel>\n                </div>\n              </div>\n            </div> -->\n              <!--<div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"head_master\" name=\"head_master\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"school_contact\" name=\"school_contact\" ngModel>\n                  </div>\n                </div>\n              </div> -->\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update Class</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n\n\n";
      /***/
    },

    /***/
    "R+ha":
    /*!***************************************************!*\
      !*** ./src/app/pages/school/school.component.css ***!
      \***************************************************/

    /*! exports provided: default */

    /***/
    function RHa(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3NjaG9vbC9zY2hvb2wuY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "R3kt":
    /*!********************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/que-ans/que-ans.component.html ***!
      \********************************************************************************************/

    /*! exports provided: default */

    /***/
    function R3kt(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Add Questions and Answer</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Quiz Code</label>\n                  <input type=\"text\" class=\"form-control\" id=\"quizcode\" name=\"quizcode\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Questions</label>\n                  <input type=\"text\" class=\"form-control\" id=\"quizquestion\" name=\"quizquestion\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 1</label>\n                  <input type=\"text\" class=\"form-control\" id=\"quizvalue1\" name=\"quizvalue1\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 2</label>\n                  <input type=\"text\" class=\"form-control\" id=\"quizvalue2\" name=\"quizvalue2\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 3</label>\n                    <input type=\"text\" class=\"form-control\" id=\"quizvalue3\" name=\"quizvalue3\" ngModel>\n                  </div>\n                </div>\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 4</label>\n                    <input type=\"text\" class=\"form-control\" id=\"quizvalue4\" name=\"quizvalue4\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                    <div class=\"form-group\">\n                      <label>Answer</label>\n                        <select class=\"form-control\" id=\"answervalue\" name=\"answervalue\" aria-label=\"Default select example\" ngModel>\n                            <option selected disabled>Select Answer</option>\n                            <option value=\"1\">Option 1</option>\n                            <option value=\"2\">Option 2</option>\n                            <option value=\"3\">Option 3</option>\n                            <option value=\"4\">Option 4</option>\n                        </select>\n                    </div>\n                </div>\n              </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Add Question</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n  \n";
      /***/
    },

    /***/
    "SDUm":
    /*!*****************************************************************************!*\
      !*** ./src/app/pages/update-que-campaign/update-que-campaign.component.css ***!
      \*****************************************************************************/

    /*! exports provided: default */

    /***/
    function SDUm(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1xdWUtY2FtcGFpZ24vdXBkYXRlLXF1ZS1jYW1wYWlnbi5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "Sy1n":
    /*!**********************************!*\
      !*** ./src/app/app.component.ts ***!
      \**********************************/

    /*! exports provided: AppComponent */

    /***/
    function Sy1n(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "AppComponent", function () {
        return AppComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./app.component.html */
      "VzVu");
      /* harmony import */


      var _app_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./app.component.css */
      "A3xY");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var AppComponent = /*#__PURE__*/_createClass(function AppComponent() {
        _classCallCheck(this, AppComponent);
      });

      AppComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-root',
        template: _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_app_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      })], AppComponent);
      /***/
    },

    /***/
    "T/eD":
    /*!**************************************************!*\
      !*** ./src/app/pages/orders/orders.component.ts ***!
      \**************************************************/

    /*! exports provided: OrdersComponent */

    /***/
    function TED(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "OrdersComponent", function () {
        return OrdersComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_orders_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./orders.component.html */
      "TgnP");
      /* harmony import */


      var _orders_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./orders.component.css */
      "jrNG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var OrdersComponent = /*#__PURE__*/function () {
        function OrdersComponent() {
          _classCallCheck(this, OrdersComponent);
        }

        _createClass(OrdersComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return OrdersComponent;
      }();

      OrdersComponent.ctorParameters = function () {
        return [];
      };

      OrdersComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-orders',
        template: _raw_loader_orders_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_orders_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], OrdersComponent);
      /***/
    },

    /***/
    "Tgkr":
    /*!***************************************************************!*\
      !*** ./src/app/pages/update-class/update-class.component.css ***!
      \***************************************************************/

    /*! exports provided: default */

    /***/
    function Tgkr(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1jbGFzcy91cGRhdGUtY2xhc3MuY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "TgnP":
    /*!******************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/orders/orders.component.html ***!
      \******************************************************************************************/

    /*! exports provided: default */

    /***/
    function TgnP(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<p>orders works!</p>\n";
      /***/
    },

    /***/
    "URxD":
    /*!**********************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/campaign/campaign.component.html ***!
      \**********************************************************************************************/

    /*! exports provided: default */

    /***/
    function URxD(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Add Campaign</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Campaign Code</label>\n                  <input type=\"text\" class=\"form-control\" id=\"campaign_code\" name=\"campaign_code\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Campaign Desc</label>\n                  <input type=\"text\" class=\"form-control\" id=\"campaign_desc\" name=\"campaign_desc\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Date</label>\n                  <!-- <mat-form-field> -->\n                    <input class=\"form-control\"  id=\"date\" name=\"date\" [matDatepicker]=\"date\" ngModel>\n                    <mat-datepicker-toggle matSuffix [for]=\"date\"></mat-datepicker-toggle>\n                    <mat-datepicker #date></mat-datepicker>\n                  <!-- </mat-form-field> -->\n                  <!-- <input type=\"text\" class=\"form-control\" id=\"date\" name=\"date\" ngModel> -->\n                </div>\n              </div>\n            </div>\n              <!--<div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"head_master\" name=\"head_master\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"school_contact\" name=\"school_contact\" ngModel>\n                  </div>\n                </div>\n              </div> -->\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Add Campaign</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n";
      /***/
    },

    /***/
    "UXV5":
    /*!**********************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/category/category.component.html ***!
      \**********************************************************************************************/

    /*! exports provided: default */

    /***/
    function UXV5(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Add Category</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <!-- <div formArrayName=\"category\"> -->\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Category Name</label>\n                  <input type=\"text\" class=\"form-control\" id=\"category_name\" name=\"category_name\" ngModel>\n                </div>\n              </div>\n            </div>\n          <!-- </div> -->\n            <!-- <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Province</label>\n                  <input type=\"text\" class=\"form-control\" id=\"province\" name=\"province\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>District</label>\n                  <input type=\"text\" class=\"form-control\" id=\"district\" name=\"district\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"head_master\" name=\"head_master\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"school_contact\" name=\"school_contact\" ngModel>\n                  </div>\n                </div>\n              </div> -->\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Add Category</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n";
      /***/
    },

    /***/
    "UoXb":
    /*!************************************************************!*\
      !*** ./src/app/pages/add-product/add-product.component.ts ***!
      \************************************************************/

    /*! exports provided: AddProductComponent */

    /***/
    function UoXb(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "AddProductComponent", function () {
        return AddProductComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_add_product_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./add-product.component.html */
      "/hC1");
      /* harmony import */


      var _add_product_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./add-product.component.css */
      "4zm/");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var AddProductComponent = /*#__PURE__*/function () {
        function AddProductComponent() {
          _classCallCheck(this, AddProductComponent);
        }

        _createClass(AddProductComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return AddProductComponent;
      }();

      AddProductComponent.ctorParameters = function () {
        return [];
      };

      AddProductComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-add-product',
        template: _raw_loader_add_product_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_add_product_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], AddProductComponent);
      /***/
    },

    /***/
    "VpS0":
    /*!********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-category/view-category.component.html ***!
      \********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function VpS0(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Category Detail</h4>\n                <a routerLink=\"/add-category\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add Category</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">Category Name</th>\n                            <th class=\"text-center\">Status</th>\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let category of response\">\n                                <td class=\"text-center\">{{category.id}}</td>\n                                <td class=\"text-center\">{{category.category_name}}</td>\n                                <td *ngIf=\"category.category_status == 1\" class=\"text-center\"><span class=\"badge bg-success\">Active</span></td>\n                                <td *ngIf=\"category.category_status == 0\" class=\"text-center\"><span class=\"badge bg-danger\">Inactive</span></td>\n                                <td class=\"text-center\">\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-category/' +category.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"categoryDelete(category.id)\">Delete</button> \n                                </td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n\n\n";
      /***/
    },

    /***/
    "VzVu":
    /*!**************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html ***!
      \**************************************************************************/

    /*! exports provided: default */

    /***/
    function VzVu(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<router-outlet></router-outlet>\n";
      /***/
    },

    /***/
    "XDJ2":
    /*!*****************************************************************!*\
      !*** ./src/app/pages/view-category/view-category.component.css ***!
      \*****************************************************************/

    /*! exports provided: default */

    /***/
    function XDJ2(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".card-header{\n    display: flex;\n    justify-content: space-between;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1jYXRlZ29yeS92aWV3LWNhdGVnb3J5LmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxhQUFhO0lBQ2IsOEJBQThCO0FBQ2xDIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvdmlldy1jYXRlZ29yeS92aWV3LWNhdGVnb3J5LmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY2FyZC1oZWFkZXJ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59Il19 */";
      /***/
    },

    /***/
    "XFH7":
    /*!***********************************************************!*\
      !*** ./src/app/pages/view-class/view-class.component.css ***!
      \***********************************************************/

    /*! exports provided: default */

    /***/
    function XFH7(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".card-header{\n    display: flex;\n    justify-content: space-between;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvdmlldy1jbGFzcy92aWV3LWNsYXNzLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSxhQUFhO0lBQ2IsOEJBQThCO0FBQ2xDIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvdmlldy1jbGFzcy92aWV3LWNsYXNzLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY2FyZC1oZWFkZXJ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59Il19 */";
      /***/
    },

    /***/
    "YRtz":
    /*!****************************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-que-campaign/view-que-campaign.component.html ***!
      \****************************************************************************************************************/

    /*! exports provided: default */

    /***/
    function YRtz(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Campaign Question Detail</h4>\n                <a routerLink=\"/add-que-campaign\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add Campaign Question</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">Quiz Code</th>\n                            <th class=\"text-center\">Question</th>\n                            <th class=\"text-center\">Option1</th>\n                            <th class=\"text-center\">Option2</th>\n                            <th class=\"text-center\">Option3</th>\n                            <th class=\"text-center\">Option4</th>\n                            <th class=\"text-center\">Answer</th>\n                            <!-- <th class=\"text-center\">Date</th> -->\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let question of response\">\n                                <td class=\"text-center\">{{question.id}}</td>\n                                <td class=\"text-center\">{{question.campaign_code}}</td>\n                                <td class=\"text-center\">{{question.campaign_question}}</td>\n                                <td class=\"text-center\">{{question.campaign_value1}}</td>\n                                <td class=\"text-center\">{{question.campaign_value2}}</td>\n                                <td class=\"text-center\">{{question.campaign_value3}}</td>\n                                <td class=\"text-center\">{{question.campaign_value4}}</td>\n                                <td class=\"text-center\">{{question.campaign_answer}}</td>\n                                <!-- <td class=\"text-center\">{{question.date}}</td> -->\n                                <td>\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-que-campaign/' +question.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"campquizDelete(question.id)\">Delete</button>\n                                </td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n";
      /***/
    },

    /***/
    "ZAI4":
    /*!*******************************!*\
      !*** ./src/app/app.module.ts ***!
      \*******************************/

    /*! exports provided: AppModule */

    /***/
    function ZAI4(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "AppModule", function () {
        return AppModule;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/platform-browser/animations */
      "R1ws");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var ngx_toastr__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ngx-toastr */
      "5eHb");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      "3Pt+");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/material/datepicker */
      "TN/R");
      /* harmony import */


      var _angular_material_input__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/material/input */
      "e6WT");
      /* harmony import */


      var _angular_material_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/material/core */
      "FKr1");
      /* harmony import */


      var _angular_material_radio__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/material/radio */
      "zQhy");
      /* harmony import */


      var _angular_material_button_toggle__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/material/button-toggle */
      "Ynp+");
      /* harmony import */


      var _sidebar_sidebar_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ./sidebar/sidebar.module */
      "wCP4");
      /* harmony import */


      var _shared_footer_footer_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ./shared/footer/footer.module */
      "cNqA");
      /* harmony import */


      var _shared_navbar_navbar_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! ./shared/navbar/navbar.module */
      "CpO+");
      /* harmony import */


      var _shared_fixedplugin_fixedplugin_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! ./shared/fixedplugin/fixedplugin.module */
      "5My1");
      /* harmony import */


      var _app_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! ./app.component */
      "Sy1n");
      /* harmony import */


      var _app_routing__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! ./app.routing */
      "beVS");
      /* harmony import */


      var _layouts_admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! ./layouts/admin-layout/admin-layout.component */
      "P6kD");
      /* harmony import */


      var _pages_product_catalog_product_catalog_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! ./pages/product-catalog/product-catalog.component */
      "+MO+");
      /* harmony import */


      var _pages_orders_orders_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! ./pages/orders/orders.component */
      "T/eD");
      /* harmony import */


      var _pages_q_q_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! ./pages/q/q.component */
      "ufD/");
      /* harmony import */


      var _pages_que_ans_que_ans_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! ./pages/que-ans/que-ans.component */
      "rlT3");
      /* harmony import */


      var _pages_login_login_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
      /*! ./pages/login/login.component */
      "D8EZ");
      /* harmony import */


      var _pages_add_product_add_product_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(
      /*! ./pages/add-product/add-product.component */
      "UoXb");
      /* harmony import */


      var _pages_view_questions_view_questions_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(
      /*! ./pages/view-questions/view-questions.component */
      "gtUP");
      /* harmony import */


      var _pages_order_details_order_details_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(
      /*! ./pages/order-details/order-details.component */
      "2wsA");
      /* harmony import */


      var _pages_locations_locations_component__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(
      /*! ./pages/locations/locations.component */
      "hNKy");
      /* harmony import */


      var _pages_users_users_component__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(
      /*! ./pages/users/users.component */
      "Ag98");
      /* harmony import */


      var _pages_school_school_component__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(
      /*! ./pages/school/school.component */
      "68Pe");
      /* harmony import */


      var _pages_view_school_view_school_component__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(
      /*! ./pages/view-school/view-school.component */
      "e178");
      /* harmony import */


      var _pages_update_school_update_school_component__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(
      /*! ./pages/update-school/update-school.component */
      "HqPM");
      /* harmony import */


      var _pages_category_category_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(
      /*! ./pages/category/category.component */
      "b7R5");
      /* harmony import */


      var _pages_view_category_view_category_component__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(
      /*! ./pages/view-category/view-category.component */
      "qVh5");
      /* harmony import */


      var _pages_update_category_update_category_component__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(
      /*! ./pages/update-category/update-category.component */
      "sxm8");
      /* harmony import */


      var _pages_campaign_campaign_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(
      /*! ./pages/campaign/campaign.component */
      "c/3C");
      /* harmony import */


      var _pages_view_campaign_view_campaign_component__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(
      /*! ./pages/view-campaign/view-campaign.component */
      "f/h0");
      /* harmony import */


      var _pages_update_campaign_update_campaign_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(
      /*! ./pages/update-campaign/update-campaign.component */
      "np11");
      /* harmony import */


      var _pages_que_campaign_que_campaign_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(
      /*! ./pages/que-campaign/que-campaign.component */
      "PVoq");
      /* harmony import */


      var _pages_view_que_campaign_view_que_campaign_component__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(
      /*! ./pages/view-que-campaign/view-que-campaign.component */
      "oyZS");
      /* harmony import */


      var _pages_update_que_campaign_update_que_campaign_component__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(
      /*! ./pages/update-que-campaign/update-que-campaign.component */
      "nsev");
      /* harmony import */


      var _pages_class_class_component__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(
      /*! ./pages/class/class.component */
      "bMsH");
      /* harmony import */


      var _pages_view_class_view_class_component__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(
      /*! ./pages/view-class/view-class.component */
      "NwO+");
      /* harmony import */


      var _pages_update_class_update_class_component__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(
      /*! ./pages/update-class/update-class.component */
      "2NOD");
      /* harmony import */


      var _pages_dialog_dialog_component__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(
      /*! ./pages/dialog/dialog.component */
      "C0BM");
      /* harmony import */


      var _pages_update_que_update_que_component__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(
      /*! ./pages/update-que/update-que.component */
      "ZWdk"); //import { NgCircleProgressModule } from 'ng-circle-progress-day-countdown';
      //import { NotifierModule } from 'angular-notifier';


      var AppModule = /*#__PURE__*/_createClass(function AppModule() {
        _classCallCheck(this, AppModule);
      });

      AppModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["NgModule"])({
        declarations: [_app_component__WEBPACK_IMPORTED_MODULE_17__["AppComponent"], _layouts_admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_19__["AdminLayoutComponent"], _pages_product_catalog_product_catalog_component__WEBPACK_IMPORTED_MODULE_20__["ProductCatalogComponent"], _pages_orders_orders_component__WEBPACK_IMPORTED_MODULE_21__["OrdersComponent"], _pages_q_q_component__WEBPACK_IMPORTED_MODULE_22__["QComponent"], _pages_que_ans_que_ans_component__WEBPACK_IMPORTED_MODULE_23__["QueAnsComponent"], _pages_login_login_component__WEBPACK_IMPORTED_MODULE_24__["LoginComponent"], _pages_add_product_add_product_component__WEBPACK_IMPORTED_MODULE_25__["AddProductComponent"], _pages_view_questions_view_questions_component__WEBPACK_IMPORTED_MODULE_26__["ViewQuestionsComponent"], _pages_order_details_order_details_component__WEBPACK_IMPORTED_MODULE_27__["OrderDetailsComponent"], _pages_locations_locations_component__WEBPACK_IMPORTED_MODULE_28__["LocationsComponent"], _pages_users_users_component__WEBPACK_IMPORTED_MODULE_29__["UsersComponent"], _pages_school_school_component__WEBPACK_IMPORTED_MODULE_30__["SchoolComponent"], _pages_view_school_view_school_component__WEBPACK_IMPORTED_MODULE_31__["ViewSchoolComponent"], _pages_update_school_update_school_component__WEBPACK_IMPORTED_MODULE_32__["UpdateSchoolComponent"], _pages_category_category_component__WEBPACK_IMPORTED_MODULE_33__["CategoryComponent"], _pages_view_category_view_category_component__WEBPACK_IMPORTED_MODULE_34__["ViewCategoryComponent"], _pages_update_category_update_category_component__WEBPACK_IMPORTED_MODULE_35__["UpdateCategoryComponent"], _pages_campaign_campaign_component__WEBPACK_IMPORTED_MODULE_36__["CampaignComponent"], _pages_view_campaign_view_campaign_component__WEBPACK_IMPORTED_MODULE_37__["ViewCampaignComponent"], _pages_update_campaign_update_campaign_component__WEBPACK_IMPORTED_MODULE_38__["UpdateCampaignComponent"], _pages_que_campaign_que_campaign_component__WEBPACK_IMPORTED_MODULE_39__["QueCampaignComponent"], _pages_view_que_campaign_view_que_campaign_component__WEBPACK_IMPORTED_MODULE_40__["ViewQueCampaignComponent"], _pages_update_que_campaign_update_que_campaign_component__WEBPACK_IMPORTED_MODULE_41__["UpdateQueCampaignComponent"], _pages_class_class_component__WEBPACK_IMPORTED_MODULE_42__["ClassComponent"], _pages_view_class_view_class_component__WEBPACK_IMPORTED_MODULE_43__["ViewClassComponent"], _pages_update_class_update_class_component__WEBPACK_IMPORTED_MODULE_44__["UpdateClassComponent"], _pages_dialog_dialog_component__WEBPACK_IMPORTED_MODULE_45__["DialogComponent"], _pages_update_que_update_que_component__WEBPACK_IMPORTED_MODULE_46__["UpdateQueComponent"]],
        imports: [_angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_1__["BrowserAnimationsModule"], _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"].forRoot(_app_routing__WEBPACK_IMPORTED_MODULE_18__["AppRoutes"], {
          useHash: true
        }), _sidebar_sidebar_module__WEBPACK_IMPORTED_MODULE_13__["SidebarModule"], _shared_navbar_navbar_module__WEBPACK_IMPORTED_MODULE_15__["NavbarModule"], ngx_toastr__WEBPACK_IMPORTED_MODULE_4__["ToastrModule"].forRoot(), _shared_footer_footer_module__WEBPACK_IMPORTED_MODULE_14__["FooterModule"], _shared_fixedplugin_fixedplugin_module__WEBPACK_IMPORTED_MODULE_16__["FixedPluginModule"], _angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClientModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormsModule"], _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ReactiveFormsModule"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__["MatDialogModule"], _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_8__["MatDatepickerModule"], _angular_material_input__WEBPACK_IMPORTED_MODULE_9__["MatInputModule"], _angular_material_core__WEBPACK_IMPORTED_MODULE_10__["MatNativeDateModule"], _angular_material_radio__WEBPACK_IMPORTED_MODULE_11__["MatRadioModule"], _angular_material_button_toggle__WEBPACK_IMPORTED_MODULE_12__["MatButtonToggleModule"] //NotifierModule
        ],
        providers: [],
        bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_17__["AppComponent"]]
      })], AppModule);
      /***/
    },

    /***/
    "ZWdk":
    /*!**********************************************************!*\
      !*** ./src/app/pages/update-que/update-que.component.ts ***!
      \**********************************************************/

    /*! exports provided: UpdateQueComponent */

    /***/
    function ZWdk(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateQueComponent", function () {
        return UpdateQueComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_que_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-que.component.html */
      "IUjg");
      /* harmony import */


      var _update_que_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-que.component.css */
      "jh9N");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateQueComponent = /*#__PURE__*/function () {
        function UpdateQueComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateQueComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateQueComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this12 = this;

            this.quizid = this.actRoute.snapshot.params['id'];
            console.log(this.quizid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/questionbyId/' + this.quizid).subscribe(function (result) {
              console.log(result); //this.response = result;

              _this12.quiz_code = result['quiz_code'];
              _this12.quiz_question = result['quiz_question'];
              _this12.quiz_value1 = result['quiz_value1'];
              _this12.quiz_value2 = result['quiz_value2'];
              _this12.quiz_value3 = result['quiz_value3'];
              _this12.quiz_value4 = result['quiz_value4'];
              _this12.answer_value = result['answer_value'];
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this13 = this;

            if (data.quiz_code != '' && data.quiz_question != '' && data.quiz_value1 != '' && data.quiz_value2 != '' && data.quiz_value3 != '' && data.quiz_value4 != '' && data.answer_value != '') {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/updatequestion/' + this.quizid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this13._location.back();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateQueComponent;
      }();

      UpdateQueComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateQueComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-que',
        template: _raw_loader_update_que_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_que_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateQueComponent);
      /***/
    },

    /***/
    "b7R5":
    /*!******************************************************!*\
      !*** ./src/app/pages/category/category.component.ts ***!
      \******************************************************/

    /*! exports provided: CategoryComponent */

    /***/
    function b7R5(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "CategoryComponent", function () {
        return CategoryComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_category_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./category.component.html */
      "UXV5");
      /* harmony import */


      var _category_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./category.component.css */
      "zQG2");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__); //import { FormGroup, FormControl,FormArray, Validators, FormBuilder } from '@angular/forms';


      var CategoryComponent = /*#__PURE__*/function () {
        //empForm!: FormGroup;
        //category!: FormArray;
        function CategoryComponent(http) {
          _classCallCheck(this, CategoryComponent);

          // this.empForm = this.fb.group({
          //   category: this.fb.group({
          //     category_name: ['',Validators.required],
          //   })
          // });
          this.http = http; // this.category = this.empForm.get("category") as FormArray;
        }

        _createClass(CategoryComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            // console.log(this.empForm.value);
            if (data.category_name != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/category', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return CategoryComponent;
      }();

      CategoryComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      CategoryComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-category',
        template: _raw_loader_category_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_category_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], CategoryComponent);
      /***/
    },

    /***/
    "bMsH":
    /*!************************************************!*\
      !*** ./src/app/pages/class/class.component.ts ***!
      \************************************************/

    /*! exports provided: ClassComponent */

    /***/
    function bMsH(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ClassComponent", function () {
        return ClassComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_class_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./class.component.html */
      "8Apr");
      /* harmony import */


      var _class_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./class.component.css */
      "F8Yp");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);

      var ClassComponent = /*#__PURE__*/function () {
        function ClassComponent(http) {
          _classCallCheck(this, ClassComponent);

          this.http = http;
        }

        _createClass(ClassComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            if (data.class_name != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/classes', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return ClassComponent;
      }();

      ClassComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      ClassComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-class',
        template: _raw_loader_class_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_class_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], ClassComponent);
      /***/
    },

    /***/
    "beVS":
    /*!********************************!*\
      !*** ./src/app/app.routing.ts ***!
      \********************************/

    /*! exports provided: AppRoutes */

    /***/
    function beVS(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "AppRoutes", function () {
        return AppRoutes;
      });
      /* harmony import */


      var _pages_login_login_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./pages/login/login.component */
      "D8EZ");
      /* harmony import */


      var _layouts_admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./layouts/admin-layout/admin-layout.component */
      "P6kD");

      var AppRoutes = [{
        path: '',
        component: _pages_login_login_component__WEBPACK_IMPORTED_MODULE_0__["LoginComponent"],
        pathMatch: 'full'
      }, {
        path: '',
        component: _layouts_admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_1__["AdminLayoutComponent"],
        children: [{
          path: '',
          loadChildren: './layouts/admin-layout/admin-layout.module#AdminLayoutModule'
        }]
      }, {
        path: '**',
        redirectTo: 'dashboard'
      }, {
        path: '**',
        redirectTo: 'product-catalog'
      }, {
        path: '**',
        redirectTo: 'orders'
      }, {
        path: '**',
        redirectTo: 'product-Q&A'
      }, {
        path: '**',
        redirectTo: 'add-product'
      }];
      /***/
    },

    /***/
    "c/3C":
    /*!******************************************************!*\
      !*** ./src/app/pages/campaign/campaign.component.ts ***!
      \******************************************************/

    /*! exports provided: CampaignComponent */

    /***/
    function c3C(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "CampaignComponent", function () {
        return CampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./campaign.component.html */
      "URxD");
      /* harmony import */


      var _campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./campaign.component.css */
      "ol2P");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);

      var CampaignComponent = /*#__PURE__*/function () {
        function CampaignComponent(http) {
          _classCallCheck(this, CampaignComponent);

          this.http = http;
        }

        _createClass(CampaignComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            data.date = new Date();

            if (data.campaign_desc != '' && data.campaign_code != '' && data.date != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/campaigns', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return CampaignComponent;
      }();

      CampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      CampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-campaign',
        template: _raw_loader_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], CampaignComponent);
      /***/
    },

    /***/
    "cNqA":
    /*!************************************************!*\
      !*** ./src/app/shared/footer/footer.module.ts ***!
      \************************************************/

    /*! exports provided: FooterModule */

    /***/
    function cNqA(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "FooterModule", function () {
        return FooterModule;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var _footer_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./footer.component */
      "jQpT");

      var FooterModule = /*#__PURE__*/_createClass(function FooterModule() {
        _classCallCheck(this, FooterModule);
      });

      FooterModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"]],
        declarations: [_footer_component__WEBPACK_IMPORTED_MODULE_4__["FooterComponent"]],
        exports: [_footer_component__WEBPACK_IMPORTED_MODULE_4__["FooterComponent"]]
      })], FooterModule);
      /***/
    },

    /***/
    "crnd":
    /*!**********************************************************!*\
      !*** ./src/$$_lazy_route_resource lazy namespace object ***!
      \**********************************************************/

    /*! no static exports found */

    /***/
    function crnd(module, exports, __webpack_require__) {
      var map = {
        "./layouts/admin-layout/admin-layout.module": ["IqXj", "layouts-admin-layout-admin-layout-module"]
      };

      function webpackAsyncContext(req) {
        if (!__webpack_require__.o(map, req)) {
          return Promise.resolve().then(function () {
            var e = new Error("Cannot find module '" + req + "'");
            e.code = 'MODULE_NOT_FOUND';
            throw e;
          });
        }

        var ids = map[req],
            id = ids[0];
        return __webpack_require__.e(ids[1]).then(function () {
          return __webpack_require__(id);
        });
      }

      webpackAsyncContext.keys = function webpackAsyncContextKeys() {
        return Object.keys(map);
      };

      webpackAsyncContext.id = "crnd";
      module.exports = webpackAsyncContext;
      /***/
    },

    /***/
    "dASM":
    /*!***************************************************!*\
      !*** ./src/app/pages/dialog/dialog.component.css ***!
      \***************************************************/

    /*! exports provided: default */

    /***/
    function dASM(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "button {\n    margin-right: 8px;\n  }\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvZGlhbG9nL2RpYWxvZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksaUJBQWlCO0VBQ25CIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvZGlhbG9nL2RpYWxvZy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiYnV0dG9uIHtcbiAgICBtYXJnaW4tcmlnaHQ6IDhweDtcbiAgfSJdfQ== */";
      /***/
    },

    /***/
    "dEHj":
    /*!***************************************************************!*\
      !*** ./src/app/pages/que-campaign/que-campaign.component.css ***!
      \***************************************************************/

    /*! exports provided: default */

    /***/
    function dEHj(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".mat-datepicker-toggle{\n    display: flex;\n    justify-content: flex-end;\n    margin-top: -40px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvcXVlLWNhbXBhaWduL3F1ZS1jYW1wYWlnbi5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0lBQ0ksYUFBYTtJQUNiLHlCQUF5QjtJQUN6QixpQkFBaUI7QUFDckIiLCJmaWxlIjoic3JjL2FwcC9wYWdlcy9xdWUtY2FtcGFpZ24vcXVlLWNhbXBhaWduLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubWF0LWRhdGVwaWNrZXItdG9nZ2xle1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICBtYXJnaW4tdG9wOiAtNDBweDtcbn0iXX0= */";
      /***/
    },

    /***/
    "e178":
    /*!************************************************************!*\
      !*** ./src/app/pages/view-school/view-school.component.ts ***!
      \************************************************************/

    /*! exports provided: ViewSchoolComponent */

    /***/
    function e178(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewSchoolComponent", function () {
        return ViewSchoolComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_school_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-school.component.html */
      "1Cp4");
      /* harmony import */


      var _view_school_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-school.component.css */
      "Pukg");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);

      var ViewSchoolComponent = /*#__PURE__*/function () {
        function ViewSchoolComponent(http, dialog) {
          _classCallCheck(this, ViewSchoolComponent);

          this.http = http;
          this.dialog = dialog;
          this.response = [];
        }

        _createClass(ViewSchoolComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this14 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/school/getregister').subscribe(function (result) {
              console.log(result);
              _this14.response = result;
            });
          } //   SchoolDelete(id:any){
          //     //console.log(id);
          //     Swal.fire({
          //       title: "Are you sure?",
          //       text: "You will not be able to recover this data!",
          //       type: "danger",
          //       showCancelButton: true,
          //       confirmButtonClass: "btn-danger",
          //       confirmButtonText: "Yes, delete it!",
          //       closeOnConfirm: false
          //     }).then()
          //     this.http.delete(environment.baseUrl+'/school/deleteregister/'+id,{observe: 'response'})
          //     .subscribe((response)=>{
          //       //console.log(result);
          //       if(response.status==200){
          //       Swal.fire("Deleted!", "Your imaginary file has been deleted.", "success");
          //       window.location.reload();
          //       }
          //       else{
          //       Swal.fire("Oops!","something went wrong","error");
          //       }
          //     })
          //  }

        }, {
          key: "openDialog",
          value: function openDialog(templateRef) {
            var dialogRef = this.dialog.open(templateRef, {
              disableClose: true,
              width: '548px'
            });
          }
        }, {
          key: "schoolDelete",
          value: function schoolDelete(id) {
            var _this15 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this15.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/school/deleteregister/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Deleted!", "Your data has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Cancelled", "Your data is safe :)", "error");
              }
            });
          }
        }]);

        return ViewSchoolComponent;
      }();

      ViewSchoolComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }];
      };

      ViewSchoolComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-school',
        template: _raw_loader_view_school_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_school_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]])], ViewSchoolComponent);
      /***/
    },

    /***/
    "f/h0":
    /*!****************************************************************!*\
      !*** ./src/app/pages/view-campaign/view-campaign.component.ts ***!
      \****************************************************************/

    /*! exports provided: ViewCampaignComponent */

    /***/
    function fH0(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewCampaignComponent", function () {
        return ViewCampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-campaign.component.html */
      "r4EQ");
      /* harmony import */


      var _view_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-campaign.component.css */
      "9RQb");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);

      var ViewCampaignComponent = /*#__PURE__*/function () {
        function ViewCampaignComponent(http, dialog) {
          _classCallCheck(this, ViewCampaignComponent);

          this.http = http;
          this.dialog = dialog;
          this.response = [];
        }

        _createClass(ViewCampaignComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this16 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getcampaign').subscribe(function (result) {
              console.log(result);
              _this16.response = result;
            });
          }
        }, {
          key: "getAllCamp",
          value: function getAllCamp() {
            var _this17 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getcampaign').subscribe(function (result) {
              console.log(result);
              _this17.response = result;
            });
          }
        }, {
          key: "statusOne",
          value: function statusOne(id) {
            var _this18 = this;

            var body = {
              "campaign_status": "0"
            };
            this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/campaignstatus/' + id, body, {
              observe: 'response'
            }).subscribe(function (response) {
              console.log(response);

              _this18.getAllCamp(); //window.location.reload();

            });
          }
        }, {
          key: "statusZero",
          value: function statusZero(id) {
            var _this19 = this;

            var body = {
              "campaign_status": "1"
            };
            this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/campaignstatus/' + id, body, {
              observe: 'response'
            }).subscribe(function (response) {
              console.log(response);

              _this19.getAllCamp(); //window.location.reload();

            });
          }
        }, {
          key: "campaignDelete",
          value: function campaignDelete(id) {
            var _this20 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this20.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/deletecampaigns/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Deleted!", "Your imaginary file has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Cancelled", "Your imaginary file is safe :)", "error");
              }
            });
          }
        }]);

        return ViewCampaignComponent;
      }();

      ViewCampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }];
      };

      ViewCampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-campaign',
        template: _raw_loader_view_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]])], ViewCampaignComponent);
      /***/
    },

    /***/
    "gmWy":
    /*!*********************************************************************!*\
      !*** ./src/app/pages/update-category/update-category.component.css ***!
      \*********************************************************************/

    /*! exports provided: default */

    /***/
    function gmWy(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1jYXRlZ29yeS91cGRhdGUtY2F0ZWdvcnkuY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "gtUP":
    /*!******************************************************************!*\
      !*** ./src/app/pages/view-questions/view-questions.component.ts ***!
      \******************************************************************/

    /*! exports provided: ViewQuestionsComponent */

    /***/
    function gtUP(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewQuestionsComponent", function () {
        return ViewQuestionsComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_questions_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-questions.component.html */
      "9Ntq");
      /* harmony import */


      var _view_questions_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-questions.component.css */
      "+gTA");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");

      var ViewQuestionsComponent = /*#__PURE__*/function () {
        function ViewQuestionsComponent(http, dialog) {
          _classCallCheck(this, ViewQuestionsComponent);

          this.http = http;
          this.dialog = dialog;
        }

        _createClass(ViewQuestionsComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this21 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/allquestion').subscribe(function (result) {
              console.log(result);
              _this21.response = result;
            });
          }
        }, {
          key: "quizDelete",
          value: function quizDelete(id) {
            var _this22 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this22.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/deletequestion/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire("Deleted!", "Your data has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire("Cancelled", "Your data is safe :)", "error");
              }
            });
          }
        }]);

        return ViewQuestionsComponent;
      }();

      ViewQuestionsComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__["MatDialog"]
        }];
      };

      ViewQuestionsComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-questions',
        template: _raw_loader_view_questions_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_questions_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_7__["MatDialog"]])], ViewQuestionsComponent);
      /***/
    },

    /***/
    "hNKy":
    /*!********************************************************!*\
      !*** ./src/app/pages/locations/locations.component.ts ***!
      \********************************************************/

    /*! exports provided: LocationsComponent */

    /***/
    function hNKy(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "LocationsComponent", function () {
        return LocationsComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_locations_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./locations.component.html */
      "K/qq");
      /* harmony import */


      var _locations_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./locations.component.css */
      "1czS");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var LocationsComponent = /*#__PURE__*/function () {
        function LocationsComponent() {
          _classCallCheck(this, LocationsComponent);
        }

        _createClass(LocationsComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return LocationsComponent;
      }();

      LocationsComponent.ctorParameters = function () {
        return [];
      };

      LocationsComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-locations',
        template: _raw_loader_locations_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_locations_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], LocationsComponent);
      /***/
    },

    /***/
    "jGP6":
    /*!*******************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/footer/footer.component.html ***!
      \*******************************************************************************************/

    /*! exports provided: default */

    /***/
    function jGP6(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<footer class=\"footer\">\n    <div class=\"container-fluid\">\n        <!-- <nav class=\"pull-left\">\n            <ul>\n\n                <li>\n                    <a href=\"https://www.creative-tim.com\">\n                        Creative Tim\n                    </a>\n                </li>\n                <li>\n                    <a href=\"http://blog.creative-tim.com\">\n                       Blog\n                    </a>\n                </li>\n                <li>\n                    <a href=\"https://www.creative-tim.com/license\">\n                        Licenses\n                    </a>\n                </li>\n            </ul>\n        </nav> -->\n        <div class=\"copyright pull-right\">\n            &copy; {{test | date: 'yyyy'}}, made with <i class=\"fa fa-heart heart\"></i> by <a href=\"https://almond.solutions/\"><img src=\"../../../assets/img/almondlogo.png\"></a>\n        </div>\n    </div>\n</footer>\n";
      /***/
    },

    /***/
    "jQpT":
    /*!***************************************************!*\
      !*** ./src/app/shared/footer/footer.component.ts ***!
      \***************************************************/

    /*! exports provided: FooterComponent */

    /***/
    function jQpT(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "FooterComponent", function () {
        return FooterComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_footer_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./footer.component.html */
      "jGP6");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var FooterComponent = /*#__PURE__*/_createClass(function FooterComponent() {
        _classCallCheck(this, FooterComponent);

        this.test = new Date();
      });

      FooterComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
        selector: 'footer-cmp',
        template: _raw_loader_footer_component_html__WEBPACK_IMPORTED_MODULE_1__["default"]
      })], FooterComponent);
      /***/
    },

    /***/
    "jh9N":
    /*!***********************************************************!*\
      !*** ./src/app/pages/update-que/update-que.component.css ***!
      \***********************************************************/

    /*! exports provided: default */

    /***/
    function jh9N(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1xdWUvdXBkYXRlLXF1ZS5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "jrNG":
    /*!***************************************************!*\
      !*** ./src/app/pages/orders/orders.component.css ***!
      \***************************************************/

    /*! exports provided: default */

    /***/
    function jrNG(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL29yZGVycy9vcmRlcnMuY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "kM/x":
    /*!************************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-category/update-category.component.html ***!
      \************************************************************************************************************/

    /*! exports provided: default */

    /***/
    function kMX(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update Category</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Category Name</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"category_name\" id=\"category_name\" name=\"category_name\" ngModel>\n                </div>\n              </div>\n            </div>\n             <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Status</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"category_status\" id=\"category_status\" name=\"category_status\" ngModel>\n                </div>\n              </div>\n              <!-- <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>District</label>\n                  <input type=\"text\" class=\"form-control\" id=\"district\" name=\"district\" ngModel>\n                </div>\n              </div> -->\n            </div>\n              <!--<div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>Commune</label>\n                    <input type=\"text\" class=\"form-control\" id=\"commune\" name=\"commune\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Head Master</label>\n                    <input type=\"text\" class=\"form-control\" id=\"head_master\" name=\"head_master\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-12\">\n                  <div class=\"form-group\">\n                    <label>School Contact</label>\n                    <input type=\"text\" class=\"form-control\" id=\"school_contact\" name=\"school_contact\" ngModel>\n                  </div>\n                </div>\n              </div> -->\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update Category</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n\n";
      /***/
    },

    /***/
    "np11":
    /*!********************************************************************!*\
      !*** ./src/app/pages/update-campaign/update-campaign.component.ts ***!
      \********************************************************************/

    /*! exports provided: UpdateCampaignComponent */

    /***/
    function np11(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateCampaignComponent", function () {
        return UpdateCampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-campaign.component.html */
      "4eiW");
      /* harmony import */


      var _update_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-campaign.component.css */
      "upht");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateCampaignComponent = /*#__PURE__*/function () {
        function UpdateCampaignComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateCampaignComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateCampaignComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this23 = this;

            this.campaignid = this.actRoute.snapshot.params['id'];
            console.log(this.campaignid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getonecampaign/' + this.campaignid).subscribe(function (result) {
              console.log(result);
              _this23.campaign_code = result['campaign_code'];
              _this23.campaign_desc = result['campaign_desc'];
              _this23.campaign_status = result['campaign_status'];
              _this23.date = result['date']; // this.response = result;
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this24 = this;

            if (data.campaign_code != '' && data.campaign_desc != '' && data.campaign_status != '' && data.date != "") {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/updatecampaigns/' + this.campaignid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this24._location.back(); //window.location.reload();

                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateCampaignComponent;
      }();

      UpdateCampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateCampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-campaign',
        template: _raw_loader_update_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateCampaignComponent);
      /***/
    },

    /***/
    "nsev":
    /*!****************************************************************************!*\
      !*** ./src/app/pages/update-que-campaign/update-que-campaign.component.ts ***!
      \****************************************************************************/

    /*! exports provided: UpdateQueCampaignComponent */

    /***/
    function nsev(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateQueCampaignComponent", function () {
        return UpdateQueCampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-que-campaign.component.html */
      "p/Jc");
      /* harmony import */


      var _update_que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-que-campaign.component.css */
      "SDUm");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateQueCampaignComponent = /*#__PURE__*/function () {
        function UpdateQueCampaignComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateQueCampaignComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateQueCampaignComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this25 = this;

            this.quizid = this.actRoute.snapshot.params['id'];
            console.log(this.quizid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/questionbyId/' + this.quizid).subscribe(function (result) {
              console.log(result); //this.response = result;

              _this25.campaign_code = result['campaign_code'];
              _this25.campaign_question = result['campaign_question'];
              _this25.campaign_value1 = result['campaign_value1'];
              _this25.campaign_value2 = result['campaign_value2'];
              _this25.campaign_value3 = result['campaign_value3'];
              _this25.campaign_value4 = result['campaign_value4'];
              _this25.campaign_answer = result['campaign_answer'];
              _this25.date = result['date'];
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this26 = this;

            if (data.campaign_code != '' && data.campaign_question != '' && data.campaign_value1 != '' && data.campaign_value2 != '' && data.campaign_value3 != '' && data.campaign_value4 != '' && data.campaign_answer != '') {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/updatequestion/' + this.quizid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this26._location.back();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateQueCampaignComponent;
      }();

      UpdateQueCampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateQueCampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-que-campaign',
        template: _raw_loader_update_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateQueCampaignComponent);
      /***/
    },

    /***/
    "oVDZ":
    /*!*****************************************************************!*\
      !*** ./src/app/pages/order-details/order-details.component.css ***!
      \*****************************************************************/

    /*! exports provided: default */

    /***/
    function oVDZ(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL29yZGVyLWRldGFpbHMvb3JkZXItZGV0YWlscy5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "ol2P":
    /*!*******************************************************!*\
      !*** ./src/app/pages/campaign/campaign.component.css ***!
      \*******************************************************/

    /*! exports provided: default */

    /***/
    function ol2P(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".mat-datepicker-toggle{\n    display: flex;\n    justify-content: flex-end;\n    margin-top: -40px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvY2FtcGFpZ24vY2FtcGFpZ24uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGFBQWE7SUFDYix5QkFBeUI7SUFDekIsaUJBQWlCO0FBQ3JCIiwiZmlsZSI6InNyYy9hcHAvcGFnZXMvY2FtcGFpZ24vY2FtcGFpZ24uY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5tYXQtZGF0ZXBpY2tlci10b2dnbGV7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuICAgIG1hcmdpbi10b3A6IC00MHB4O1xufSJdfQ== */";
      /***/
    },

    /***/
    "oyZS":
    /*!************************************************************************!*\
      !*** ./src/app/pages/view-que-campaign/view-que-campaign.component.ts ***!
      \************************************************************************/

    /*! exports provided: ViewQueCampaignComponent */

    /***/
    function oyZS(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewQueCampaignComponent", function () {
        return ViewQueCampaignComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-que-campaign.component.html */
      "YRtz");
      /* harmony import */


      var _view_que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-que-campaign.component.css */
      "+OEC");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);

      var ViewQueCampaignComponent = /*#__PURE__*/function () {
        function ViewQueCampaignComponent(http, dialog) {
          _classCallCheck(this, ViewQueCampaignComponent);

          this.http = http;
          this.dialog = dialog;
          this.response = [];
        }

        _createClass(ViewQueCampaignComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this27 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/allquestion').subscribe(function (result) {
              console.log(result);
              _this27.response = result;
            });
          }
        }, {
          key: "openDialog",
          value: function openDialog(templateRef) {
            var dialogRef = this.dialog.open(templateRef, {
              disableClose: true,
              width: '548px'
            });
          }
        }, {
          key: "campquizDelete",
          value: function campquizDelete(id) {
            var _this28 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this28.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/campaign/deletequestion/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Deleted!", "Your data has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Cancelled", "Your data is safe :)", "error");
              }
            });
          }
        }]);

        return ViewQueCampaignComponent;
      }();

      ViewQueCampaignComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }];
      };

      ViewQueCampaignComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-que-campaign',
        template: _raw_loader_view_que_campaign_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_que_campaign_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]])], ViewQueCampaignComponent);
      /***/
    },

    /***/
    "p/Jc":
    /*!********************************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/update-que-campaign/update-que-campaign.component.html ***!
      \********************************************************************************************************************/

    /*! exports provided: default */

    /***/
    function pJc(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"row\">\n    <div class=\"col-md-12\">\n      <div class=\"card card-user\">\n        <div class=\"card-header\">\n          <h5 class=\"card-title\">Update Campaign Questions and Answer</h5>\n        </div>\n        <div class=\"card-body\">\n          <form #question=\"ngForm\" (ngSubmit)=\"onSubmit(question.value)\">\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Campaign Quiz Code</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_code\" id=\"campaign_code\" name=\"campaign_code\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-12\">\n                <div class=\"form-group\">\n                  <label>Questions</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_question\" id=\"campaign_question\" name=\"campaign_question\" ngModel>\n                </div>\n              </div>\n            </div>\n            <div class=\"row\">\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 1</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_value1\" id=\"campaign_value1\" name=\"campaign_value1\" ngModel>\n                </div>\n              </div>\n              <div class=\"col-md-6\">\n                <div class=\"form-group\">\n                  <label>Option 2</label>\n                  <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_value2\" id=\"campaign_value2\" name=\"campaign_value2\" ngModel>\n                </div>\n              </div>\n            </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 3</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_value3\" id=\"campaign_value3\" name=\"campaign_value3\" ngModel>\n                  </div>\n                </div>\n                <div class=\"col-md-6\">\n                  <div class=\"form-group\">\n                    <label>Option 4</label>\n                    <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_value4\" id=\"campaign_value4\" name=\"campaign_value4\" ngModel>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-md-6\">\n                    <div class=\"form-group\">\n                        <label>Answer</label>\n                        <input type=\"text\" class=\"form-control\" [ngModel]=\"campaign_answer\" id=\"campaign_answer\" name=\"campaign_answer\" ngModel>\n                        <!-- <select class=\"form-control\" [ngModel]=\"answer_value\" id=\"answer_value\" name=\"answer_value\" aria-label=\"Default select example\" ngModel>\n                            <option selected disabled>Select Answer</option>\n                            <option value=\"1\">Option 1</option>\n                            <option value=\"2\">Option 2</option>\n                            <option value=\"3\">Option 3</option>\n                            <option value=\"4\">Option 4</option>\n                        </select> -->\n                    </div>\n                </div>\n                <!-- <div class=\"col-md-6\">\n                    <div class=\"form-group\">\n                        <label>Date</label>\n                        <input type=\"text\" class=\"form-control\" [ngModel]=\"date\" id=\"date\" name=\"date\" ngModel>\n                    </div>\n                </div> -->\n              </div>\n            <div class=\"row\">\n              <div class=\"update ml-auto mr-auto\">\n                <button type=\"submit\" class=\"btn btn-primary btn-round\">Update Question</button>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n  \n\n\n";
      /***/
    },

    /***/
    "pG9d":
    /*!*************************************************!*\
      !*** ./src/app/pages/login/login.component.css ***!
      \*************************************************/

    /*! exports provided: default */

    /***/
    function pG9d(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = ".login {\n    display: flex;\n    justify-content: center;\n    margin-top: 6%;\n    width: 100%;\n}\n\n.logo {\n    position: relative;\n}\n\n.logo-image {\n    width:130px;\n}\n\n.heading_login {\n    top: 54px;\n    position: relative;\n    left: -30px;\n}\n\n.row {\n    position: relative;\n    display: flex;\n    justify-content: center;\n    margin-top: 5%;\n}\n\n.row_design {\n    margin-top:1% !important;\n}\n\n.submit_but {\n    background-color: #eb9038 !important;\n}\n\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvcGFnZXMvbG9naW4vbG9naW4uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtJQUNJLGFBQWE7SUFDYix1QkFBdUI7SUFDdkIsY0FBYztJQUNkLFdBQVc7QUFDZjs7QUFFQTtJQUNJLGtCQUFrQjtBQUN0Qjs7QUFFQTtJQUNJLFdBQVc7QUFDZjs7QUFFQTtJQUNJLFNBQVM7SUFDVCxrQkFBa0I7SUFDbEIsV0FBVztBQUNmOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLGFBQWE7SUFDYix1QkFBdUI7SUFDdkIsY0FBYztBQUNsQjs7QUFFQTtJQUNJLHdCQUF3QjtBQUM1Qjs7QUFFQTtJQUNJLG9DQUFvQztBQUN4QyIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2xvZ2luL2xvZ2luLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubG9naW4ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgbWFyZ2luLXRvcDogNiU7XG4gICAgd2lkdGg6IDEwMCU7XG59XG5cbi5sb2dvIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5cbi5sb2dvLWltYWdlIHtcbiAgICB3aWR0aDoxMzBweDtcbn1cblxuLmhlYWRpbmdfbG9naW4ge1xuICAgIHRvcDogNTRweDtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgbGVmdDogLTMwcHg7XG59XG5cbi5yb3cge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIG1hcmdpbi10b3A6IDUlO1xufVxuXG4ucm93X2Rlc2lnbiB7XG4gICAgbWFyZ2luLXRvcDoxJSAhaW1wb3J0YW50O1xufVxuXG4uc3VibWl0X2J1dCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ViOTAzOCAhaW1wb3J0YW50O1xufVxuXG5cbiJdfQ== */";
      /***/
    },

    /***/
    "plWm":
    /*!****************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/users/users.component.html ***!
      \****************************************************************************************/

    /*! exports provided: default */

    /***/
    function plWm(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">User Details</h4>\n                <!-- <a routerLink=\"/add-product\"><button type=\"button\" class=\"btn btn-warning Add-items\">Add Product</button></a> -->\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th>Name</th>\n                            <th>Phone No.</th>\n                            <!-- <th class=\"text-center\">Image</th> -->\n                            <th class=\"text-center\">Category</th>\n                            <th class=\"text-center\">Class</th>\n                            <th class=\"text-center\">School Code</th>\n                            <!-- <th class=\"text-center\">Participant Function</th> -->\n                            <th class=\"text-center\">Date</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let user of response\">\n                                <td class=\"text-center\">{{user.id}}</td>\n                                <td>{{user.participant_full_name}}</td>\n                                <td>{{user.participant_phone}}</td>\n                                <!-- <td class=\"text-center\"><img class=\"product-image-width\" src=\"assets/img/almondlogo.png\" alt=\"\"></td> -->\n                                <td class=\"text-center\">{{user.participant_category}}</td>\n                                <td class=\"text-center\">{{user.participant_class}}</td>\n                                <td class=\"text-center\">{{user.code_school}}</td>\n                                <!-- <td class=\"text-center\">{{user.}}</td> -->\n                                <td class=\"text-center\">{{user.date}}</td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n";
      /***/
    },

    /***/
    "qVh5":
    /*!****************************************************************!*\
      !*** ./src/app/pages/view-category/view-category.component.ts ***!
      \****************************************************************/

    /*! exports provided: ViewCategoryComponent */

    /***/
    function qVh5(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "ViewCategoryComponent", function () {
        return ViewCategoryComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_view_category_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./view-category.component.html */
      "VpS0");
      /* harmony import */


      var _view_category_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./view-category.component.css */
      "XDJ2");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/material/dialog */
      "iELJ");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);

      var ViewCategoryComponent = /*#__PURE__*/function () {
        function ViewCategoryComponent(http, dialog) {
          _classCallCheck(this, ViewCategoryComponent);

          this.http = http;
          this.dialog = dialog;
          this.response = [];
        }

        _createClass(ViewCategoryComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this29 = this;

            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getcategory').subscribe(function (result) {
              console.log(result);
              _this29.response = result;
            });
          }
        }, {
          key: "openDialog",
          value: function openDialog(templateRef) {
            var dialogRef = this.dialog.open(templateRef, {
              disableClose: true,
              width: '548px'
            });
          }
        }, {
          key: "categoryDelete",
          value: function categoryDelete(id) {
            var _this30 = this;

            sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire({
              title: "Are you sure?",
              text: "You will not be able to recover this data!",
              type: "danger",
              showCancelButton: true,
              confirmButtonClass: "btn-danger",
              confirmButtonText: "Yes, delete it!",
              closeOnConfirm: false
            }).then(function (isConfirm) {
              if (isConfirm.value) {
                _this30.http["delete"](environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/deletecategory/' + id, {
                  observe: 'response'
                }).subscribe(function (response) {
                  console.log(response.status);

                  if (response.status == 200) {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Deleted!", "Your data has been deleted.", "success");
                    window.location.reload();
                  } else {
                    sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Oops!", "something went wrong", "error");
                  }
                });
              } else {
                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire("Cancelled", "Your data is safe :)", "error");
              }
            });
          }
        }]);

        return ViewCategoryComponent;
      }();

      ViewCategoryComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]
        }];
      };

      ViewCategoryComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-view-category',
        template: _raw_loader_view_category_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_view_category_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_material_dialog__WEBPACK_IMPORTED_MODULE_6__["MatDialog"]])], ViewCategoryComponent);
      /***/
    },

    /***/
    "r4EQ":
    /*!********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/view-campaign/view-campaign.component.html ***!
      \********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function r4EQ(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n           <div class=\"card\">\n            <div class=\"card-header\">\n                <h4 class=\"card-title\">Campaign Detail</h4>\n                <a routerLink=\"/add-campaign\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add Campaign</button></a>\n            </div>\n            <div class=\"card-body\">\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead class=\"text-primary\">\n                            <th class=\"text-center\">#</th>\n                            <th class=\"text-center\">Campaign Code</th>\n                            <th class=\"text-center\">Campaign Desc</th>\n                            <th class=\"text-center\">Campaign Status</th>\n                            <th class=\"text-center\">Date</th>\n                            <!--<th>School Head Master</th>\n                            <th>School Contact</th> -->\n                            <th class=\"text-center\">Action</th>\n                        </thead>\n                        <tbody>\n                            <tr *ngFor=\"let campaign of response\">\n                                <td class=\"text-center\">{{campaign.id}}</td>\n                                <td class=\"text-center\">{{campaign.campaign_code}}</td>\n                                <td class=\"text-center\">{{campaign.campaign_desc}}</td>\n                                <td *ngIf=\"campaign.campaign_status == 1\" class=\"text-center\"><button class=\"badge bg-success\" (click)=\"statusOne(campaign.id)\">Active</button></td>\n                                <td *ngIf=\"campaign.campaign_status == 0\" class=\"text-center\"><button class=\"badge bg-danger\" (click)=\"statusZero(campaign.id)\">Inactive</button></td>\n                                <td class=\"text-center\">{{campaign.date}}</td>\n                                <!--<td>{{question.option3}}</td>\n                                <td>{{question.option3}}</td>\n                                <td>{{question.option4}}</td> -->\n                                <td class=\"text-center\">\n                                    <button class=\"btn-warning\" [routerLink]=\"['/update-campaign/' +campaign.id]\">Edit</button> | \n                                    <button class=\"btn-danger\" type=\"button\" mat-raised-button (click)=\"campaignDelete(campaign.id)\">Delete</button> |\n                                    <a [routerLink]=\"['/view-poll-question/' +campaign.campaign_code]\"><button class=\"btn-info\" type=\"button\" mat-raised-button >View</button></a>  \n                                </td>\n                            </tr>\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n           </div>\n        </div>\n    </div>\n</div>\n\n\n\n\n";
      /***/
    },

    /***/
    "rlT3":
    /*!****************************************************!*\
      !*** ./src/app/pages/que-ans/que-ans.component.ts ***!
      \****************************************************/

    /*! exports provided: QueAnsComponent */

    /***/
    function rlT3(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "QueAnsComponent", function () {
        return QueAnsComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_que_ans_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./que-ans.component.html */
      "R3kt");
      /* harmony import */


      var _que_ans_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./que-ans.component.css */
      "xbZI");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6__);

      var QueAnsComponent = /*#__PURE__*/function () {
        function QueAnsComponent(http) {
          _classCallCheck(this, QueAnsComponent);

          this.http = http;
        }

        _createClass(QueAnsComponent, [{
          key: "onSubmit",
          value: function onSubmit(data) {
            if (data.quizcode != '' && data.quizquestion != '' && data.quizvalue1 != '' && data.quizvalue2 != '' && data.quizvalue3 != '' && data.quizvalue4 != '' && data.answervalue != '') {
              this.http.post(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/question', data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Thank you...', 'Your data submitted succesfully!', 'success');
                  window.location.reload();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_6___default.a.fire('Please fill all the fields!');
            }
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return QueAnsComponent;
      }();

      QueAnsComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }];
      };

      QueAnsComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-que-ans',
        template: _raw_loader_que_ans_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_que_ans_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])], QueAnsComponent);
      /***/
    },

    /***/
    "sxm8":
    /*!********************************************************************!*\
      !*** ./src/app/pages/update-category/update-category.component.ts ***!
      \********************************************************************/

    /*! exports provided: UpdateCategoryComponent */

    /***/
    function sxm8(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "UpdateCategoryComponent", function () {
        return UpdateCategoryComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_update_category_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./update-category.component.html */
      "kM/x");
      /* harmony import */


      var _update_category_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./update-category.component.css */
      "gmWy");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common/http */
      "tk/3");
      /* harmony import */


      var environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! environments/environment */
      "AytR");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      "PdH4");
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7__);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");

      var UpdateCategoryComponent = /*#__PURE__*/function () {
        function UpdateCategoryComponent(http, actRoute, router, _location) {
          _classCallCheck(this, UpdateCategoryComponent);

          this.http = http;
          this.actRoute = actRoute;
          this.router = router;
          this._location = _location;
        }

        _createClass(UpdateCategoryComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this31 = this;

            this.categoryid = this.actRoute.snapshot.params['id'];
            console.log(this.categoryid);
            this.http.get(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/getonecategory/' + this.categoryid).subscribe(function (result) {
              console.log(result);
              _this31.response = result;
              _this31.category_name = _this31.response['category_name'];
              _this31.category_status = _this31.response['category_status'];
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit(data) {
            var _this32 = this;

            if (data.category_name != '') {
              this.http.put(environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].baseUrl + '/user/updatecategory/' + this.categoryid, data, {
                observe: 'response'
              }).subscribe(function (response) {
                console.log(response);

                if (response.status == 200) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Thank you...', 'Your data updated succesfully!', 'success');

                  _this32._location.back();
                } else {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('something went wrong');
                }
              });
            } else {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_7___default.a.fire('Please fill all the fields!');
            }
          }
        }]);

        return UpdateCategoryComponent;
      }();

      UpdateCategoryComponent.ctorParameters = function () {
        return [{
          type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"]
        }, {
          type: _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"]
        }, {
          type: _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]
        }];
      };

      UpdateCategoryComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-update-category',
        template: _raw_loader_update_category_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_update_category_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_6__["Router"], _angular_common__WEBPACK_IMPORTED_MODULE_8__["Location"]])], UpdateCategoryComponent);
      /***/
    },

    /***/
    "uAkj":
    /*!******************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/dialog/dialog.component.html ***!
      \******************************************************************************************/

    /*! exports provided: default */

    /***/
    function uAkj(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<h1 mat-dialog-title>Delete Detail</h1>\n<div mat-dialog-content>\n  Would you like to delete?\n</div>\n<div mat-dialog-actions>\n  <button mat-button mat-dialog-close>No</button>\n  <button mat-button mat-dialog-close cdkFocusInitial>Yes</button>\n</div>\n";
      /***/
    },

    /***/
    "ufD/":
    /*!****************************************!*\
      !*** ./src/app/pages/q/q.component.ts ***!
      \****************************************/

    /*! exports provided: QComponent */

    /***/
    function ufD(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "QComponent", function () {
        return QComponent;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _raw_loader_q_component_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! raw-loader!./q.component.html */
      "Kpac");
      /* harmony import */


      var _q_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./q.component.css */
      "Id3b");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");

      var QComponent = /*#__PURE__*/function () {
        function QComponent() {
          _classCallCheck(this, QComponent);
        }

        _createClass(QComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);

        return QComponent;
      }();

      QComponent.ctorParameters = function () {
        return [];
      };

      QComponent = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
        selector: 'app-q',
        template: _raw_loader_q_component_html__WEBPACK_IMPORTED_MODULE_1__["default"],
        styles: [_q_component_css__WEBPACK_IMPORTED_MODULE_2__["default"]]
      }), Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"])("design:paramtypes", [])], QComponent);
      /***/
    },

    /***/
    "upht":
    /*!*********************************************************************!*\
      !*** ./src/app/pages/update-campaign/update-campaign.component.css ***!
      \*********************************************************************/

    /*! exports provided: default */

    /***/
    function upht(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3VwZGF0ZS1jYW1wYWlnbi91cGRhdGUtY2FtcGFpZ24uY29tcG9uZW50LmNzcyJ9 */";
      /***/
    },

    /***/
    "vtrx":
    /*!******************************************************************!*\
      !*** ./src/app/layouts/admin-layout/admin-layout.component.scss ***!
      \******************************************************************/

    /*! exports provided: default */

    /***/
    function vtrx(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2xheW91dHMvYWRtaW4tbGF5b3V0L2FkbWluLWxheW91dC5jb21wb25lbnQuc2NzcyJ9 */";
      /***/
    },

    /***/
    "wCP4":
    /*!*******************************************!*\
      !*** ./src/app/sidebar/sidebar.module.ts ***!
      \*******************************************/

    /*! exports provided: SidebarModule */

    /***/
    function wCP4(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export (binding) */


      __webpack_require__.d(__webpack_exports__, "SidebarModule", function () {
        return SidebarModule;
      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! tslib */
      "mrSG");
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      "ofXK");
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      "tyNb");
      /* harmony import */


      var _sidebar_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./sidebar.component */
      "47Jg");

      var SidebarModule = /*#__PURE__*/_createClass(function SidebarModule() {
        _classCallCheck(this, SidebarModule);
      });

      SidebarModule = Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"])([Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterModule"], _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"]],
        declarations: [_sidebar_component__WEBPACK_IMPORTED_MODULE_4__["SidebarComponent"]],
        exports: [_sidebar_component__WEBPACK_IMPORTED_MODULE_4__["SidebarComponent"]]
      })], SidebarModule);
      /***/
    },

    /***/
    "xbZI":
    /*!*****************************************************!*\
      !*** ./src/app/pages/que-ans/que-ans.component.css ***!
      \*****************************************************/

    /*! exports provided: default */

    /***/
    function xbZI(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL3F1ZS1hbnMvcXVlLWFucy5jb21wb25lbnQuY3NzIn0= */";
      /***/
    },

    /***/
    "yv/5":
    /*!********************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/order-details/order-details.component.html ***!
      \********************************************************************************************************/

    /*! exports provided: default */

    /***/
    function yv5(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<p>order-details works!</p>\n";
      /***/
    },

    /***/
    "ywSW":
    /*!****************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/login/login.component.html ***!
      \****************************************************************************************/

    /*! exports provided: default */

    /***/
    function ywSW(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"column\">\n    <div class=\"container-fluid\">\n        <div class=\"login\">\n            <div class=\"logo\">\n                \n                  <!-- <div class=\"logo-image-small\">\n                    <img class=\"logo-image\" src=\"../../assets/img/vouch.png\">\n                  </div> -->\n                \n                <!-- <a href=\"http://3.108.135.160/\" class=\"simple-text logo-normal\">\n                  Vouch.Club\n                </a> -->\n              </div>\n              <br>\n            <h1 class=\"heading_login\">Airtel Trivia Login</h1>\n        </div>\n        <div class=\"\">\n            <form>\n                <div class=\"row align-items-start\">\n                    <div class=\"col-md-4 px-1\">\n                        <div class=\"form-group\">\n                        <label>Username</label>\n                        <input type=\"text\" class=\"form-control\" placeholder=\"Username\" value=\"michael23\">\n                        </div>\n                    </div>\n                </div>\n                <div class=\"row align-items-start row_design\">\n                    <div class=\"col-md-4 px-1\">\n                        <div class=\"form-group\">\n                        <label for=\"exampleInputEmail1\">Password</label>\n                        <input type=\"password\" class=\"form-control\" placeholder=\"Password\">\n                        </div>\n                    </div>\n                </div>\n                <div class=\"row align-items-start row_design\">\n                    <a routerLink=\"/#/dashboard\"><button type=\"button\" class=\"btn btn-warning submit_but\">Login</button></a>\n                </div>\n            </form>\n        </div>\n    </div>\n</div>\n";
      /***/
    },

    /***/
    "zQG2":
    /*!*******************************************************!*\
      !*** ./src/app/pages/category/category.component.css ***!
      \*******************************************************/

    /*! exports provided: default */

    /***/
    function zQG2(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL3BhZ2VzL2NhdGVnb3J5L2NhdGVnb3J5LmNvbXBvbmVudC5jc3MifQ== */";
      /***/
    },

    /***/
    "zRkE":
    /*!*******************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/shared/navbar/navbar.component.html ***!
      \*******************************************************************************************/

    /*! exports provided: default */

    /***/
    function zRkE(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n<nav class=\"navbar navbar-expand-lg navbar-absolute fixed-top navbar-transparent\">\n  <div class=\"container-fluid\">\n    <div class=\"navbar-wrapper\">\n      <div class=\"navbar-toggle\">\n        <button type=\"button\" class=\"navbar-toggler\" (click)=\"sidebarToggle()\">\n          <span class=\"navbar-toggler-bar bar1\"></span>\n          <span class=\"navbar-toggler-bar bar2\"></span>\n          <span class=\"navbar-toggler-bar bar3\"></span>\n        </button>\n      </div>\n      <a class=\"navbar-brand\" href=\"javascript:void(0)\">{{getTitle()}}</a>\n    </div>\n    <button class=\"navbar-toggler\" type=\"button\" (click)=\"collapse()\"\n      [attr.aria-expanded]=\"!isCollapsed\" aria-controls=\"collapseExample\">\n      <span class=\"navbar-toggler-bar navbar-kebab\"></span>\n      <span class=\"navbar-toggler-bar navbar-kebab\"></span>\n      <span class=\"navbar-toggler-bar navbar-kebab\"></span>\n    </button>\n    <div class=\"collapse navbar-collapse justify-content-end\" id=\"collapseExample\" [ngbCollapse]=\"isCollapsed\">\n      <form>\n        <div class=\"input-group no-border\">\n          <input type=\"text\" value=\"\" class=\"form-control\" placeholder=\"Search...\">\n          <div class=\"input-group-append\">\n            <div class=\"input-group-text\">\n              <i class=\"nc-icon nc-zoom-split\"></i>\n            </div>\n          </div>\n        </div>\n      </form>\n      <ul class=\"navbar-nav\">\n        <li class=\"nav-item\">\n          <a class=\"nav-link btn-magnify\" href=\"javascript:void(0)\">\n            <i class=\"nc-icon nc-layout-11\"></i>\n            <p>\n              <span class=\"d-lg-none d-md-block\">Stats</span>\n            </p>\n          </a>\n        </li>\n\n        <li class=\"nav-item btn-rotate\" ngbDropdown placement=\"bottom-left\">\n          <a class=\"nav-link\" ngbDropdownToggle id=\"navbarDropdownMenuLink\" >\n            <i class=\"nc-icon nc-bell-55\"></i>\n            <p>\n              <span class=\"d-lg-none d-md-block\">Some Actions</span>\n            </p>\n          </a>\n          <div ngbDropdownMenu aria-labelledby=\"navbarDropdownMenuLink\" class=\"dropdown-menu dropdown-menu-right\">\n            <a ngbDropdownItem href=\"javascript:void(0)\">Action</a>\n            <a ngbDropdownItem href=\"javascript:void(0)\">Another action</a>\n            <a ngbDropdownItem href=\"javascript:void(0)\">Something else here</a>\n          </div>\n        </li>\n        <li class=\"nav-item\">\n          <a class=\"nav-link btn-rotate\" href=\"javascript:void(0)\">\n            <i class=\"nc-icon nc-settings-gear-65\"></i>\n            <p>\n              <span class=\"d-lg-none d-md-block\">Account</span>\n            </p>\n          </a>\n        </li>\n      </ul>\n    </div>\n  </div>\n</nav>\n";
      /***/
    },

    /***/
    "zUnb":
    /*!*********************!*\
      !*** ./src/main.ts ***!
      \*********************/

    /*! no exports provided */

    /***/
    function zUnb(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      "fXoL");
      /* harmony import */


      var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/platform-browser-dynamic */
      "a3Wg");
      /* harmony import */


      var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./app/app.module */
      "ZAI4");
      /* harmony import */


      var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./environments/environment */
      "AytR");
      /*!
      
      =========================================================
      * Paper Dashboard Angular - v2.1.0
      =========================================================
      
      * Product Page: https://www.creative-tim.com/product/paper-dashboard-angular
      * Copyright 2019 Creative Tim (https://www.creative-tim.com)
      * Licensed under MIT (https://github.com/creativetimofficial/paper-dashboard-angular/blob/master/LICENSE.md)
      
      * Coded by Creative Tim
      
      =========================================================
      
      * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
      
      */


      if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].production) {
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
      }

      Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"]);
      /***/
    },

    /***/
    "zXDk":
    /*!************************************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pages/product-catalog/product-catalog.component.html ***!
      \************************************************************************************************************/

    /*! exports provided: default */

    /***/
    function zXDk(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "<div class=\"main-content\">\n    <div class=\"row\">\n        <div class=\"col-md-12\">\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div style=\"background-color: beige;\">\n                        <h4 class=\"card-title\">Total Question</h4>\n                        <h3 style=\"text-align: center;\">{{totalque}}</h3>\n                    </div>\n                    <div class=\"dot\"><span>{{display}}</span></div>\n                    <div style=\"background-color: aliceblue;\">\n                        <h4 class=\"card-title\">Total Attempt Question</h4>\n                        <h3 style=\"text-align: center;\">0</h3>\n                    </div>\n                    <!-- <a routerLink=\"/add-que-campaign\"><button type=\"button\" class=\"btn btn-primary Add-items\">Add Campaign Question</button></a> -->\n                </div>\n                <div class=\"card-body\">\n                    <div class=\"d-flex flex-column align-items-center\">\n                        <!-- <app-title [title]=\"quiz.name\" [subtitle]=\"quiz.description\"></app-title> -->\n                        <div id=\"headButtons\">\n                            <button class=\"btn btn-success btn-lg\">Presenter</button>\n                            <button class=\"btn btn-warning btn-lg\" (click)=\"quizStart()\">Start Quiz</button>\n                        </div>\n                        <div id=\"question\" class=\"d-flex flex-column question\" *ngFor=\"let questions of question\">\n                        <!-- <div *ngIf=\"questions.campaign_status==1\"> -->\n                        <div><h1>{{questions.campaign_question}}</h1></div>\n                        <mat-button-toggle-group class=\"mat-button-main\" id=\"addressType\" name=\"addressType\" aria-label=\"Font Style\" ngModel>\n                            <mat-button-toggle class=\"toggle-button\" value=\"Fruits\"><p class=\"select-option\">{{questions.campaign_value1}}</p></mat-button-toggle>\n                            <mat-button-toggle class=\"toggle-button\" value=\"Leaves\"><p class=\"select-option\">{{questions.campaign_value2}}</p></mat-button-toggle>\n                            <mat-button-toggle class=\"toggle-button\" value=\"Flowers\"><p class=\"select-option\">{{questions.campaign_value3}}</p></mat-button-toggle>\n                            <mat-button-toggle class=\"toggle-button\" value=\"Roots\"><p class=\"select-option\">{{questions.campaign_value4}}</p></mat-button-toggle>\n                        </mat-button-toggle-group>\n                        <button id=\"result\" (click)=\"showNext()\" class=\"btn btn-dark mx-auto m-4 btn-lg app-bg-light-purple\">Display Result</button>\n                        <button id=\"next\" class=\"btn btn-grey mx-auto m-4 btn-lg app-bg-light-purple\">Next</button>\n                    </div>\n                    <!-- </div> -->\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</div>";
      /***/
    },

    /***/
    "zvoc":
    /*!**************************************************************************************!*\
      !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/sidebar/sidebar.component.html ***!
      \**************************************************************************************/

    /*! exports provided: default */

    /***/
    function zvoc(module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony default export */


      __webpack_exports__["default"] = "\n<div class=\"sidebar-wrapper\">\n  <div class=\"logo\">\n    <a href=\"\" class=\"simple-text logo-mini\">\n      <div class=\"logo-image-small\">\n        <img src=\"assets/img/Airtel_logo.png\">\n      </div>\n    </a>\n    <a href=\"\" class=\"simple-text logo-normal\" style=\"font-weight: 600;\">\n      Airtel Trivia\n    </a>\n  </div>\n  <!-- <div class=\"logo\">\n    <a href=\"http://3.108.135.160/\" class=\"simple-text logo-mini\">\n      <div class=\"logo-image-small\">\n        <img src=\"../../assets/img/Airtel_logo.png\">\n      </div>\n    </a>\n    <a href=\"http://3.108.135.160/\" class=\"simple-text logo-normal\" style=\"font-weight: 400;\">\n      Airtel Trivia\n    </a>\n  </div> -->\n    <ul class=\"nav\">\n        <!-- <li *ngFor=\"let menuItem of menuItems\" routerLinkActive=\"active\" class=\"{{menuItem.class}}\">\n            <a [routerLink]=\"[menuItem.path]\">\n                <i class=\"nc-icon {{menuItem.icon}}\"></i>\n                <p>{{menuItem.title}}</p>\n            </a>\n           \n        </li>\n         -->\n\n    </ul>\n\n\n    <ul id=\"accordion\" class=\"accordion\" >\n      <li *ngFor=\"let menu of menus; let i = index\" \n        [class.active]=\"menu.active\">\n        <div class=\"menu\" (click)=\"toggle(i)\">\n          <i [class]=\"menu.iconClass\"></i>\n          <i [class]=\"menu.dropClass\"></i>\n          <a [class]=\"menu.urlClass\" [href]=\"menu.url\">{{ menu.name }}</a>\n          <!-- <i class=\"fa fa-chevron-down\"></i> -->\n        </div>\n        <ul class=\"submenu\" #submenu \n          [style.height.px]=\"menu.active ? submenu.scrollHeight : 0\">\n          <li *ngFor=\"let submenu of menu.submenu\">\n            <a class=\"submenu_a\" [href]=\"submenu.url\">{{ submenu.name }}</a>\n          </li>\n        </ul>\n      </li>\n    </ul>\n</div>\n\n<style>\n  .accordion {\n  width: 100%;\n  max-width: 360px;\n  margin: -20px;\n  background: #fff;\n  border-radius: 4px;\n  list-style-type: none;\n}\n\n.accordion .menu {\n  position: relative;\n  padding: 15px 15px 15px 45px;\n  /* color: #4d4d4d; */\n  font-weight: bold;\n  border-bottom: 1px solid #ccc;\n  cursor: pointer;\n  transition: all 0.4s ease;\n}\n\n.accordion li:last-child .menu {\n  border-bottom: 0;\n}\n\n.accordion li i {\n  position: absolute;\n  top: 1.2rem;\n  left: 1rem;\n  color: #595959;\n  transition: all 0.4s ease;\n}\n\n.accordion li i.fa-chevron-down {\n  right: 1rem;\n  left: auto;\n}\n\n.accordion li.active i.fa-chevron-down {\n  transform: rotate(180deg);\n}\n\n/* .accordion li.active .menu {\n  color: #b63b4d;\n}\n\n.accordion li.active i {\n  color: #b63b4d;\n} */\n\n.accordion li a.hideurl{\n  pointer-events: none;\n   cursor: not-allowed; \n}\n\n/* Show submenu */\n.accordion li.active .submenu {\n  /*\n    height: 0 -> height: auto;는 transition이 동작하지 않는다.\n    max-height: 임의의 높이;를 지정하면 transition이 동작하지만 타이밍이 망가진다.\n    max-height: 1000px;과 max-height: 133px;을 비교해 보라!\n    height를 1000px으로 transition할 시간에 실제로는 133px정도만 transition하므로 여는 시간이 닫는 시간보다 빠르다.\n  */\n  /* max-height: 1000px; */\n  /* max-height: 133px; */\n}\n\n.submenu {\n  height: 0;\n  overflow: hidden;\n  /* background: #444359; */\n  font-size: 14px;\n  transition: height 0.4s ease;\n}\n\n.submenu li {\n  border-bottom: 1px solid #4b4a5e;\n}\n\n.accordion li:last-child .submenu {\n  border-radius: 0 0 4px 4px;\n}\n\n.accordion li:last-child .submenu li:last-child {\n  border-bottom: 0;\n}\n\n.submenu a {\n  display: block;\n  text-decoration: none;\n  color: black;\n  padding: 12px;\n  padding-left: 42px;\n  transition: all 0.25s ease-in-out;\n}\n\n.submenu a:hover {\n  /* background: #b63b4d; */\n  color: black;\n}\n\n/* .submenu .active{\n  background-color: #b63b4d !important;\n} */\n\n/* .submenu li a:active{\n  background-color: #b63b4d !important;\n} */\n\n/* .active {\n    color: red;\n    font-weight:bool;\n} */\n\n/* .submenu li a.active.selectColor{\n  color:white;\n    background-color:#385900;\n    font-weight:bold;\n} */\n\n</style>\n\n\n\n";
      /***/
    }
  }, [[0, "runtime", "vendor"]]]);
})();
//# sourceMappingURL=main-es5.js.map