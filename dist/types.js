// ── API response shapes ────────────────────────────
// ── API response codes ─────────────────────────────
export var ResponseCode;
(function (ResponseCode) {
    ResponseCode[ResponseCode["Success"] = 0] = "Success";
    ResponseCode[ResponseCode["NoResults"] = 1] = "NoResults";
    ResponseCode[ResponseCode["InvalidParameter"] = 2] = "InvalidParameter";
    ResponseCode[ResponseCode["TokenNotFound"] = 3] = "TokenNotFound";
    ResponseCode[ResponseCode["TokenEmpty"] = 4] = "TokenEmpty";
})(ResponseCode || (ResponseCode = {}));
