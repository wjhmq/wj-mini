import Taro from '@tarojs/taro'

/**
 * 请求位置权限
 * @returns {Promise}
 */
export function requestLocation() {
  return new Promise((resolve, reject) => {
    Taro.getSetting({
      success: (res) => {
        if (res.authSetting['scope.userLocation']) {
          // 已授权
          resolve(true)
        } else {
          // 未授权，发起授权请求
          Taro.authorize({
            scope: 'scope.userLocation',
            success: () => {
              resolve(true)
            },
            fail: () => {
              // 用户拒绝授权，引导用户打开设置
              Taro.showModal({
                title: '提示',
                content: '需要获取您的位置信息，请在设置中开启位置权限',
                confirmText: '去设置',
                success: (modalRes) => {
                  if (modalRes.confirm) {
                    Taro.openSetting({
                      success: (settingRes) => {
                        if (settingRes.authSetting['scope.userLocation']) {
                          resolve(true)
                        } else {
                          reject(new Error('用户未授权'))
                        }
                      }
                    })
                  } else {
                    reject(new Error('用户拒绝授权'))
                  }
                }
              })
            }
          })
        }
      }
    })
  })
}

/**
 * 获取当前位置
 * @returns {Promise}
 */
export function getLocation() {
  return new Promise((resolve, reject) => {
    requestLocation()
      .then(() => {
        Taro.getLocation({
          type: 'wgs84',
          success: (res) => {
            resolve({
              latitude: res.latitude,
              longitude: res.longitude,
              speed: res.speed,
              accuracy: res.accuracy
            })
          },
          fail: (err) => {
            reject(err)
          }
        })
      })
      .catch(reject)
  })
}

/**
 * 请求相册权限
 * @returns {Promise}
 */
export function requestAlbum() {
  return new Promise((resolve, reject) => {
    Taro.getSetting({
      success: (res) => {
        if (res.authSetting['scope.writePhotosAlbum']) {
          resolve(true)
        } else {
          Taro.authorize({
            scope: 'scope.writePhotosAlbum',
            success: () => {
              resolve(true)
            },
            fail: () => {
              Taro.showModal({
                title: '提示',
                content: '需要保存图片到相册，请在设置中开启相册权限',
                confirmText: '去设置',
                success: (modalRes) => {
                  if (modalRes.confirm) {
                    Taro.openSetting({
                      success: (settingRes) => {
                        if (settingRes.authSetting['scope.writePhotosAlbum']) {
                          resolve(true)
                        } else {
                          reject(new Error('用户未授权'))
                        }
                      }
                    })
                  } else {
                    reject(new Error('用户拒绝授权'))
                  }
                }
              })
            }
          })
        }
      }
    })
  })
}

/**
 * 选择图片
 * @param {Object} options
 * @returns {Promise}
 */
export function chooseImage(options = {}) {
  return new Promise((resolve, reject) => {
    Taro.chooseImage({
      count: options.count || 1,
      sizeType: options.sizeType || ['original', 'compressed'],
      sourceType: options.sourceType || ['album', 'camera'],
      success: (res) => {
        resolve(res.tempFilePaths)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

/**
 * 保存图片到相册
 * @param {string} filePath
 * @returns {Promise}
 */
export function saveImageToAlbum(filePath) {
  return new Promise((resolve, reject) => {
    requestAlbum()
      .then(() => {
        Taro.saveImageToPhotosAlbum({
          filePath: filePath,
          success: () => {
            Taro.showToast({
              title: '保存成功',
              icon: 'success'
            })
            resolve(true)
          },
          fail: (err) => {
            reject(err)
          }
        })
      })
      .catch(reject)
  })
}
