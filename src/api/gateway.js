import request from '@/utils/request'

/**
 * 获取升级信息
 * @param {*} data
 */
export function gatewayQueryUpgradeFileAPI(data) {
  return request({
    url: 'gateway/queryUpgradeFile',
    method: 'post',
    data: data
  })
}
