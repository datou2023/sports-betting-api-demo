// Fortune AI 体育竞猜系统 API 对接示例
// 更多信息: https://www.cpys2026.com/products/sports-betting

const API_BASE = 'https://api.your-domain.com/v1';

async function apiRequest(endpoint, params = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': process.env.API_KEY },
    body: JSON.stringify(params),
  });
  return res.json();
}

// 获取实时赔率
async function getOdds(matchId) {
  return apiRequest('/odds/realtime', { match_id: matchId });
}

// 提交投注
async function placeBet(userId, matchId, betType, amount, odds) {
  return apiRequest('/bet/place', {
    user_id: userId,
    match_id: matchId,
    bet_type: betType,
    amount,
    odds,
  });
}

// 查询用户余额
async function getBalance(userId) {
  return apiRequest('/user/balance', { user_id: userId });
}

module.exports = { getOdds, placeBet, getBalance };
