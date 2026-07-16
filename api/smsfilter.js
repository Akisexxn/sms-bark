export const runtime = "edge";
export default async function handler(req) {
  // 此处替换为你自己的Bark密钥
  const BARK_KEY = "UNZ29QxTuxgynbzfemAQ5J";
  // 验证码过滤关键词，可自行增减
  const filterList = ["验证码","校验码","动态码","安全码","登录码","取件码","短信码","验证"];

  const { searchParams } = new URL(req.url);
  const sendPhone = searchParams.get("num");
  const smsText = searchParams.get("txt");

  // 无短信数据直接返回
  if (!sendPhone || !smsText) return Response.json({msg:"无短信数据"},{status:200});

  let needPush = false;
  for(let word of filterList){
    if(smsText.includes(word)){
      needPush = true;
      break;
    }
  }

  // 匹配验证码推送Bark通知
  if(needPush){
    const pushUrl = `https://api.day.app/${BARK_KEY}/验证码提醒?body=来自${sendPhone}：${smsText}&sound=alert&icon=sms&autoCopy=1`;
    await fetch(pushUrl);
  }

  return Response.json({status:"ok",push:needPush},{status:200});
}
