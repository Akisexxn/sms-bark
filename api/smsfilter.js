export const runtime = "edge";
export default async function handler(req) {
  const BARK_KEY = "UNZ90xTuxgynbzfeaQ5J";
  const filterList = ["验证码", "校验码", "动态码", "安全码", "登录码", "短信码", "短信验证码"];

  // 读取 POST 请求的 FormData 或纯文本
  let phone = "", smsText = "";
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("form-urlencoded")) {
    const formData = await req.formData();
    phone = formData.get("num") || formData.get("phone") || "";
    smsText = formData.get("txt") || formData.get("text") || "";
  } else {
    const text = await req.text();
    // 手动解析 a=1&b=2 格式
    const params = new URLSearchParams(text);
    phone = params.get("num") || params.get("phone") || "";
    smsText = params.get("txt") || params.get("text") || "";
  }

  if (!phone || !smsText) return Response.json({ msg: "无短信数据" });

  // 关键词过滤逻辑不变...
  let needPush = filterList.some(word => smsText.includes(word));
  if (needPush) {
    await fetch(`https://api.day.app/${BARK_KEY}/验证码提醒?body=来自${phone}: ${smsText}&sound=alert&icon=sms&autoCopy=1`);
  }
  return Response.json({ status: "ok", push: needPush });
}
