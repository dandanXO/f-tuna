'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function PassContinuously() {
  const [theme, setTheme] = React.useState('daily')
  const t = useLocale()
  return (
    <div className="rule">
      <div data-v-3ff80090="" className="bet-rules-bet-content">
        <div
          className="maindiv stlnt en-gb font16 2"
          style={{ overflow: 'hidden' }}
        >
          <div className="sbk-rules-title">
            {t('helpText.PassContinuously.zxsrv5')}
          </div>
          <p>{t('helpText.PassContinuously.omjdm9')}</p>
          <p>{t('helpText.PassContinuously.l888am')}</p>
          <p>{t('helpText.PassContinuously.cnh6bo')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.zhh4qk')}</li>
            <li>{t('helpText.PassContinuously.ej92pc')}</li>
            <li>{t('helpText.PassContinuously.oqz6p3')}</li>
          </ul>

          <p>{t('helpText.PassContinuously.prntum')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.fw94ji')}</li>
            <li>{t('helpText.PassContinuously.wqfyw5')}</li>
            <li>{t('helpText.PassContinuously.jnhyfb')}</li>
          </ul>

          <p>{t('helpText.PassContinuously.dvilbb')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.r8gqou')}</li>
            <li>{t('helpText.PassContinuously.g8cwkg')}</li>
            <li>{t('helpText.PassContinuously.h8mn7j')}</li>
            <li>{t('helpText.PassContinuously.rpbgjm')}</li>
          </ul>

          <p>{t('helpText.PassContinuously.bg9va8')}</p>
          <p>{t('helpText.PassContinuously.h7nb7r')}</p>
          <p>{t('helpText.PassContinuously.ze3ybd')}</p>
          <p>{t('helpText.PassContinuously.hvrbd2')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.jqv0ge')}</li>
            <li>{t('helpText.PassContinuously.tj9ucg')}</li>
          </ul>
          <p>{t('helpText.PassContinuously.n62ujv')}</p>
          <p>{t('helpText.PassContinuously.i7brj9')}</p>
          <p>{t('helpText.PassContinuously.3thqws')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.5cfonp')}</li>
            <li>{t('helpText.PassContinuously.u8ask9')}</li>
            <li>{t('helpText.PassContinuously.ylpg3b')}</li>
          </ul>
          <p>{t('helpText.PassContinuously.07fg4l')}</p>
          <p>{t('helpText.PassContinuously.jbug15')}</p>

          <div className="sbk-rules-title">
            {t('helpText.PassContinuously.h2svuj')}
          </div>
          <p>{t('helpText.PassContinuously.evts5r')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.516hu8')}</li>
            <li>{t('helpText.PassContinuously.hje928')}</li>
            <li>{t('helpText.PassContinuously.x9ioqs')}</li>
          </ul>
          <p>{t('helpText.PassContinuously.k5w0yl')}</p>
          <p>{t('helpText.PassContinuously.iac7gq')}</p>
          <p>{t('helpText.PassContinuously.tm1xij')}</p>

          <table
            className="tblrules"
            width="100%"
            border={5}
            cellSpacing="5"
            cellPadding="6"
          >
            <tbody>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#5A6375' : '#222222',
                  color: '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.vv4kmg')}</td>
                <td>{t('helpText.PassContinuously.jc6sj7')}</td>
                <td>
                  <strong>{t('helpText.PassContinuously.2xfs2b')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.r6qf5e')}</strong>
                </td>
                <td>{t('helpText.PassContinuously.g8gjdl')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.80nopf')}</td>
                <td>{t('helpText.PassContinuously.mjptyf')}</td>
                <td>{t('helpText.PassContinuously.j1dr8c')}</td>
                <td>{t('helpText.PassContinuously.dfdy2h')}</td>
                <td>{t('helpText.PassContinuously.1uamz8')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>
                  <strong>{t('helpText.PassContinuously.qgw0af')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.utkfbs')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.7duhip')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.7dv7vc')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.ylevtx')}</strong>
                </td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.hw13hr')}</td>
                <td>{t('helpText.PassContinuously.lixxqi')}</td>
                <td>{t('helpText.PassContinuously.cscmpb')}</td>
                <td>{t('helpText.PassContinuously.zhe4v2')}</td>
                <td>{t('helpText.PassContinuously.cqx2id')}</td>
              </tr>
            </tbody>
          </table>

          <p>{t('helpText.PassContinuously.nlfq86')}</p>
          <p>{t('helpText.PassContinuously.e3dbgq')}</p>
          <p>
            {t('helpText.PassContinuously.qaf6en')}
            <strong>{t('helpText.PassContinuously.hm5zbl')}</strong>
          </p>
          <ul>
            <li>{t('helpText.PassContinuously.6wge5e')}</li>
            <li>{t('helpText.PassContinuously.itoy7i')}</li>
            <li>{t('helpText.PassContinuously.ie41fj')}</li>
            <li>{t('helpText.PassContinuously.7eosqg')}</li>
          </ul>
          <p>{t('helpText.PassContinuously.sed3kn')}</p>
          <table
            className="tblrules"
            width="100%"
            border={1}
            cellSpacing="5"
            cellPadding="6"
          >
            <tbody>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#5A6375' : '#222222',
                  color: '#ffffff',
                }}
              >
                <td height="36">{t('helpText.PassContinuously.co9vmm')}</td>
                <td>{t('helpText.PassContinuously.4e454k')}</td>
                <td>
                  <strong>{t('helpText.PassContinuously.mqfmk8')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.eb2cdm')}</strong>
                </td>
                <td>{t('helpText.PassContinuously.w3wumk')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>
                  <strong>{t('helpText.PassContinuously.m7k75c')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.kjqjmr')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.j9rkhg')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.fmshwl')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.g0gex2')}</strong>
                </td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.oq47us')}</td>
                <td>{t('helpText.PassContinuously.jnzzkv')}</td>
                <td>{t('helpText.PassContinuously.45emju')}</td>
                <td>{t('helpText.PassContinuously.ukt8lh')}</td>
                <td>{t('helpText.PassContinuously.r6l8wk')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.a60xqd')}</td>
                <td>{t('helpText.PassContinuously.79k8x2')}</td>
                <td>{t('helpText.PassContinuously.fv84jw')}</td>
                <td>{t('helpText.PassContinuously.rgpnmi')}</td>
                <td>{t('helpText.PassContinuously.gap5ei')}</td>
              </tr>
            </tbody>
          </table>

          <p>{t('helpText.PassContinuously.l437g9')}</p>
          <p>{t('helpText.PassContinuously.cbq32i')}</p>
          <p>{t('helpText.PassContinuously.zr2643')}</p>
          <ul>
            <li>
              {t('helpText.PassContinuously.9npqcx')}
              <br />
              {t('helpText.PassContinuously.92jfpr')}
              <br />
              {t('helpText.PassContinuously.excqp9')}
              <br />
              {t('helpText.PassContinuously.bj9qhb')}
            </li>
            <li>{t('helpText.PassContinuously.vf4xrv')}</li>
            <li>{t('helpText.PassContinuously.wy6az6')}</li>
            <li>{t('helpText.PassContinuously.avk3rl')}</li>
          </ul>

          <p>{t('helpText.PassContinuously.57qja2')}</p>
          <table
            className="tblrules"
            width="100%"
            border={1}
            cellSpacing="5"
            cellPadding="6"
          >
            <tbody>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#5A6375' : '#222222',
                  color: '#ffffff',
                }}
              >
                <td>
                  <strong>{t('helpText.PassContinuously.p7g4qb')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.n7xwxh')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.6mdo5l')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.3xtbsk')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.ocw0db')}</strong>
                </td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.ncisqv')}</td>
                <td>{t('helpText.PassContinuously.mtrood')}</td>
                <td>{t('helpText.PassContinuously.dzxkvv')}</td>
                <td>{t('helpText.PassContinuously.ns8dcp')}</td>
                <td>{t('helpText.PassContinuously.wq6m0t')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>{t('helpText.PassContinuously.aaphze')}</td>
                <td>{t('helpText.PassContinuously.v9thsd')}</td>
                <td>{t('helpText.PassContinuously.h2fcr8')}</td>
                <td>{t('helpText.PassContinuously.2n00ee')}</td>
                <td>{t('helpText.PassContinuously.j0mpkw')}</td>
              </tr>
              <tr
                style={{
                  backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                  color: theme === 'daily' ? '#5A6375' : '#ffffff',
                }}
              >
                <td>
                  <strong>{t('helpText.PassContinuously.gl436e')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.qlorhb')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.fgznni')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.wnz44k')}</strong>
                </td>
                <td>
                  <strong>{t('helpText.PassContinuously.p401o7')}</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <p>{t('helpText.PassContinuously.uyrnzm')}</p>
          <p>{t('helpText.PassContinuously.taqnex')}</p>
          <p>{t('helpText.PassContinuously.a6kt8x')}</p>
          <ul>
            <li>{t('helpText.PassContinuously.9detw7')}</li>
            <li>{t('helpText.PassContinuously.fa472j')}</li>
            <li>
              {t('helpText.PassContinuously.tfs1jg')}
              <br />
              {t('helpText.PassContinuously.tcj9s4')}
              <br />
              {t('helpText.PassContinuously.yi15ke')}
              <br />
              {t('helpText.PassContinuously.2atdjp')}
            </li>

            <li>{t('helpText.PassContinuously.bs8do7')}</li>
            <li>{t('helpText.PassContinuously.h2cexd')}</li>
          </ul>

          <div className="sbk-rules-title">
            {t('helpText.PassContinuously.i1ys18')}
          </div>
          <p>{t('helpText.PassContinuously.nicfye')}</p>
          <div style={{ overflowX: 'auto' }}>
            <table
              className="tblrules"
              width="900px"
              border={1}
              cellSpacing="5"
              cellPadding="6"
            >
              <tbody>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#5A6375' : '#222222',
                    color: '#ffffff',
                  }}
                >
                  <td>
                    <strong>{t('helpText.PassContinuously.fhp7d1')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.ulc29l')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.wxejaq')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                  <td>
                    <strong>{t('helpText.PassContinuously.revkl7')}</strong>
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.hzdvi9')}</strong>
                  </td>
                  <td>2</td>
                  <td>1</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.t2xweb')}</strong>
                  </td>
                  <td>3</td>
                  <td>1</td>

                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.diwzgm')}</strong>
                  </td>
                  <td>4</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.gpmd5b')}</strong>
                  </td>
                  <td>5</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.1n5wsd')}</strong>
                  </td>
                  <td>6</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.6rk95h')}</strong>
                  </td>
                  <td>7</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.if5shl')}</strong>
                  </td>
                  <td>8</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.jrhs6l')}</strong>
                  </td>
                  <td>9</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.55ipis')}</strong>
                  </td>
                  <td>10</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td>1</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.shorxc')}</strong>
                  </td>
                  <td>3</td>
                  <td>4</td>
                  <td>3</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.5wt75a')}</strong>
                  </td>
                  <td>4</td>
                  <td>11</td>
                  <td>6</td>
                  <td>4</td>
                  <td>1</td>

                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.pb3rmz')}</strong>
                  </td>
                  <td>5</td>
                  <td>26</td>
                  <td>10</td>
                  <td>10</td>
                  <td>5</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.s64cm8')}</strong>
                  </td>
                  <td>6</td>
                  <td>57</td>
                  <td>15</td>
                  <td>20</td>
                  <td>15</td>
                  <td>6</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.uu27no')}</strong>
                  </td>
                  <td>7</td>
                  <td>120</td>
                  <td>21</td>
                  <td>35</td>
                  <td>35</td>
                  <td>21</td>
                  <td>7</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>

                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.lw4eq8')}</strong>
                  </td>
                  <td>8</td>
                  <td>247</td>
                  <td>28</td>
                  <td>56</td>
                  <td>70</td>
                  <td>56</td>
                  <td>28</td>
                  <td>8</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.xyb12u')}</strong>
                  </td>
                  <td>9</td>
                  <td>502</td>
                  <td>36</td>
                  <td>84</td>
                  <td>126</td>
                  <td>126</td>
                  <td>84</td>
                  <td>36</td>
                  <td>9</td>
                  <td>1</td>
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#ffffff' : '#999999',
                      color: '#ffffff',
                    }}
                  >
                    &nbsp;
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td
                    style={{
                      backgroundColor:
                        theme === 'daily' ? '#5A6375' : '#222222',
                      color: '#ffffff',
                    }}
                  >
                    <strong>{t('helpText.PassContinuously.966471')}</strong>
                  </td>
                  <td>10</td>
                  <td>1013</td>
                  <td>45</td>
                  <td>120</td>
                  <td>210</td>
                  <td>252</td>
                  <td>210</td>
                  <td>120</td>
                  <td>45</td>
                  <td>10</td>
                  <td>1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>{t('helpText.PassContinuously.8b5xyd')}</p>
          <p>
            <strong>{t('helpText.PassContinuously.es898o')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.1wpyxr')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.dmder9')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.likocy')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.9k4v8s')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.hl441f')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.i4weua')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.k21yd5')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.e5ar77')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.0mvpt8')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.n4aa6g')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.l70eas')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.0a1j9d')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.0di5em')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.d5i35h')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.h20j09')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.o8d4y3')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.v6tfpp')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.epsf7e')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.blu0mb')}</li>
          </ul>
          <p>
            <strong>{t('helpText.PassContinuously.giixj6')}</strong>
          </p>
          <ul style={{ listStyle: 'none' }}>
            <li>{t('helpText.PassContinuously.rwic1f')}</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
