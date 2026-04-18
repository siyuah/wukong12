
import { jsonp } from '@/utils'

const center72BaseUrl = 'https://center.72crm.com/'
/**
 * 注册访问埋点
 * @param {*} data
 */
export function userVisitTrackAPI(discount) {
  console.log({
    url: `${center72BaseUrl}user/addUserDiscount`,
    params: { discount }
  })
  return jsonp({
    url: `${center72BaseUrl}user/addUserDiscount`,
    params: { discount }
  })
}
