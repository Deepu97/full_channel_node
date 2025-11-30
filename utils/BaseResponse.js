class BaseResponse {
    constructor(data, code = 'OK', request = null, message = '') {
      this.success = code === 'OK';
      this.code = code;
      this.data = data;
      this.request = request;
      this.message = message;
    }
  }
  
  module.exports = BaseResponse;
  