// 用户登录和注册表单项的通用代码

class FieldValidator {
  /**
   * 构造器
   * @param {String} txtId 文本框id
   * @param {*} validatorFunc 验证规则函数
   */
  constructor(txtId, validatorFunc) {
    this.validatorFunc = validatorFunc;
    // 获取dom元素
    this.input = $(`#${txtId}`);
    this.p = this.input.nextElementSibling;
    // 事件注册，失去焦点时进行表单验证
    this.input.onblur = () => {
      this.validate();
    };
  }

  /**
   * 验证方法，成功返回true，失败返回false
   */
  async validate() {
    const err = await this.validatorFunc(this.input.value);
    if (err) {
      // 有错误
      this.p.innerText = err;
      return false;
    } else {
      this.p.innerText = "";
      return true;
    }
  }

  /**
   * 对传入的所有验证器统一验证
   * @param {FieldValidator[]} validators
   */
  static async validate(...validators) {
    const proms = validators.map((v) => v.validate());
    const results = await Promise.all(proms);
    return results.every((r) => r);
  }
}
