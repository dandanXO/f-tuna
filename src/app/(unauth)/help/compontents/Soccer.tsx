'use client'
import React from 'react'
import '../styles/rule.scss'
import { useLocale } from '@/hp/component/Locale'

export default function Soccer() {
  const [theme, setTheme] = React.useState('daily')
  const t = useLocale()
  return (
    <div className="rule">
      <div className="maindiv stlnt en-gb font16 21">
        <div className="sbk-rules-title">{t('helpText.Soccer.dm6bgg')}</div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.yoay41')}</li>
          <li>{t('helpText.Soccer.0vmcmh')}</li>
          <li>{t('helpText.Soccer.71vgfj')}</li>
          <li>{t('helpText.Soccer.intghl')}</li>
          <li>{t('helpText.Soccer.nucigj')}</li>
          <li>{t('helpText.Soccer.k349q6')}</li>
          <li>{t('helpText.Soccer.4gblai')}</li>
          <li>{t('helpText.Soccer.zk4o0u')}</li>
          <li>{t('helpText.Soccer.5vwbkb')}</li>
          <li>{t('helpText.Soccer.q5i7ut')}</li>
          <li>{t('helpText.Soccer.kfe0mk')}</li>
          <li>{t('helpText.Soccer.3gt9iy')}</li>
          <li>{t('helpText.Soccer.xnkhjy')}</li>
          <li>{t('helpText.Soccer.veraup')}</li>
          <li>{t('helpText.Soccer.3wif3r')}</li>
          <li>{t('helpText.Soccer.vryfsk')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.ybc0wn')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.3vvezn')}</strong>
        </div>
        <p>
          <strong>{t('helpText.Soccer.dm6bgg')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ax8ich')}</li>
          <li>{t('helpText.Soccer.qs2vfg')}</li>
          <li>{t('helpText.Soccer.akjb2h')}</li>
          <li>{t('helpText.Soccer.n8e9jr')}</li>
          <li>
            {t('helpText.Soccer.5b12xe')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.bbq2yn')}</li>
              <li>{t('helpText.Soccer.b54b63')}</li>
              <li>{t('helpText.Soccer.su2n1f')}</li>
            </ul>
          </li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.r08kgw')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.gnajwx')}</li>
          <li>{t('helpText.Soccer.15481q')}</li>
          <li>{t('helpText.Soccer.3fvuqm')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.cpo2vk')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.9nizd1')}</li>
          <li>{t('helpText.Soccer.lt63wp')}</li>
          <li>{t('helpText.Soccer.coclq7')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.4f8szi')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.hmuslm')}</li>
          <li>{t('helpText.Soccer.q1yuio')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.c4f5gw')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.hbksgl')}</li>
          <li>{t('helpText.Soccer.kjfha9')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.nlnz1q')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.2lawfl')}</li>
          <li>{t('helpText.Soccer.jkb8ya')}</li>
          <li>{t('helpText.Soccer.ctddwa')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.2e5anj')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.96o3q9')}</li>
          <li>{t('helpText.Soccer.hbxfht')}</li>
          <li>{t('helpText.Soccer.wi927r')}</li>
          <li>{t('helpText.Soccer.uu689f')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.2e5anj1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.96o3q91')}</li>
          <li>{t('helpText.Soccer.hbxfht1')}</li>
        </ul>

        <br />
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
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.x85st1')}</td>
              <td>{t('helpText.Soccer.3an70m')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.fvbwgh')}</td>
              <td>{t('helpText.Soccer.rxy3lm')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.keppfy')}</td>
              <td>{t('helpText.Soccer.nc00v9')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.zgju2g')}</td>
              <td>{t('helpText.Soccer.2efqy8')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.oci67t')}</td>
              <td>{t('helpText.Soccer.cj1l7s')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.emiqea')}</td>
              <td>{t('helpText.Soccer.ndi99m')}</td>
            </tr>
          </tbody>
        </table>
        <br />

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.8888cv')}</strong>
        </div>
        <p>
          <strong>{t('helpText.Soccer.firli5')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.t6wgqr')}</li>
          <li>{t('helpText.Soccer.jlb1uw')}</li>
          <li>{t('helpText.Soccer.qn5eic')}</li>
          <li>
            {t('helpText.Soccer.9bx4ft')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.flsuhd')}</li>
              <li>{t('helpText.Soccer.h4j50t')}</li>
              <li>{t('helpText.Soccer.fb09zp')}</li>
            </ul>
          </li>
          <li>
            {t('helpText.Soccer.3gsfue')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>
                {t('helpText.Soccer.s1ajgb')}
                <ul style={{ listStyle: 'lower-roman' }}>
                  <li>{t('helpText.Soccer.r0vx1g')}</li>
                  <li>{t('helpText.Soccer.o2wxu9')}</li>
                </ul>
              </li>
              <li>
                {t('helpText.Soccer.ykvd69')}
                <ul style={{ listStyle: 'lower-roman' }}>
                  <li>{t('helpText.Soccer.pg77je')}</li>
                  <li>{t('helpText.Soccer.arttze')}</li>
                </ul>
              </li>
              <li>
                {t('helpText.Soccer.hxu1ym')}
                <ul style={{ listStyle: 'lower-roman' }}>
                  <li>{t('helpText.Soccer.6h1768')}</li>
                  <li>{t('helpText.Soccer.1ob0vi')}</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.35zb3q')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.st7exi')}</li>
          <li>{t('helpText.Soccer.k6ezza')}</li>
          <li>{t('helpText.Soccer.9g9xdf')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.1wks0k')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.zhfto5')}</li>
          <li>{t('helpText.Soccer.exf02r')}</li>
          <li>{t('helpText.Soccer.q56yrm')}</li>
          <li>{t('helpText.Soccer.9frm9h')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.wc0m3i')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.w33oic')}</li>
          <li>{t('helpText.Soccer.5stzof')}</li>
          <li>{t('helpText.Soccer.17o14k')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.2ci3ul')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofijxu')}</li>
          <li>{t('helpText.Soccer.a90mk9')}</li>
          <li>{t('helpText.Soccer.cyuqon')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.upjs8z')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.bk3cpn')}</li>
          <li>{t('helpText.Soccer.k60sn8')}</li>
          <li>{t('helpText.Soccer.z50m1y')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.ta9j4k')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.9mbiuz')}</li>
          <li>{t('helpText.Soccer.5uiw7w')}</li>
          <li>{t('helpText.Soccer.ciydy9')}</li>
          <li>{t('helpText.Soccer.pfos1e')}</li>
        </ul>
        <br />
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
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.x85st1')}</td>
              <td>{t('helpText.Soccer.3an70m')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.fvbwgh')}</td>
              <td>{t('helpText.Soccer.rxy3lm')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.keppfy')}</td>
              <td>{t('helpText.Soccer.nc00v9')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.zgju2g')}</td>
              <td>{t('helpText.Soccer.2efqy8')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.oci67t')}</td>
              <td>{t('helpText.Soccer.cj1l7s')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.emiqea')}</td>
              <td>{t('helpText.Soccer.ndi99m')}</td>
            </tr>
          </tbody>
        </table>
        <br />
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.wxu1u8')}</strong>
        </div>
        <p>
          <strong>{t('helpText.Soccer.tfdmfs')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.n5uk0q')}</li>
          <li>{t('helpText.Soccer.fqctpr')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.m2cb9m')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.vanzei')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.b23o2a')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.0p7ftp')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.mh4uhe')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.1y5kco')}</li>
          <li>{t('helpText.Soccer.7qp9hp')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.te779d')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.b7bf4a')}</li>
          <li>{t('helpText.Soccer.tf3vim')}</li>
          <li>{t('helpText.Soccer.0q79uf')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.ebvpre')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.qyqjnt')}</li>
          <li>{t('helpText.Soccer.arho7k')}</li>
          <li>{t('helpText.Soccer.9yjrvr')}</li>
        </ul>
        <br />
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
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.x85st1')}</td>
              <td>{t('helpText.Soccer.3an70m')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.fvbwgh')}</td>
              <td>{t('helpText.Soccer.rxy3lm')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.keppfy')}</td>
              <td>{t('helpText.Soccer.nc00v9')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.zgju2g')}</td>
              <td>{t('helpText.Soccer.2efqy8')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.oci67t')}</td>
              <td>{t('helpText.Soccer.cj1l7s')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.emiqea')}</td>
              <td>{t('helpText.Soccer.ndi99m')}</td>
            </tr>
          </tbody>
        </table>
        <br />

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.un5q79')}</strong>
        </div>
        <p>
          <strong>{t('helpText.Soccer.g9pods')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.4m5t4j')}</li>
          <li>{t('helpText.Soccer.ey1frm')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.nzze3k')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.3547lu')}</li>
          <li>{t('helpText.Soccer.km79sa')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.uxdeso')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.q0k70h')}</li>
          <li>{t('helpText.Soccer.rhl4dq')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.141684')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ssgh9t')}</li>
          <li>{t('helpText.Soccer.it2r7g')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.5omgrt')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.kzkj2n')}</li>
          <li>{t('helpText.Soccer.tk4cui')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.d6yikn')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.uvan1k')}</li>
          <li>{t('helpText.Soccer.ul5kcg')}</li>
          <li>{t('helpText.Soccer.wyn28l')}</li>
        </ul>
        <br />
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
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.x85st1')}</td>
              <td>{t('helpText.Soccer.3an70m')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.fvbwgh')}</td>
              <td>{t('helpText.Soccer.rxy3lm')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.keppfy')}</td>
              <td>{t('helpText.Soccer.nc00v9')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.zgju2g')}</td>
              <td>{t('helpText.Soccer.2efqy8')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.oci67t')}</td>
              <td>{t('helpText.Soccer.cj1l7s')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.emiqea')}</td>
              <td>{t('helpText.Soccer.ndi99m')}</td>
            </tr>
          </tbody>
        </table>
        <br />

        <p>
          <strong>{t('helpText.Soccer.neg8ma')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.24vraa')}</li>
          <li>{t('helpText.Soccer.r3j4w6')}</li>
          <li>{t('helpText.Soccer.6dqndo')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.ncjdvh')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.xzthts')}</li>
          <li>{t('helpText.Soccer.37samn')}</li>
          <li>{t('helpText.Soccer.yobdwy')}</li>
          <li>{t('helpText.Soccer.u7mb27')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.vmnpbg')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.e0pjbj')}</li>
          <li>{t('helpText.Soccer.86a6qb')}</li>
          <li>{t('helpText.Soccer.rme29g')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.vmnpbg1')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.e0pjbj1')}</li>
          <li>{t('helpText.Soccer.86a6qb1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.b56uxg')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.anqpfb')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.vwd1od')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.zmgqch')}</li>
          <li>{t('helpText.Soccer.xxc61m')}</li>
          <li>{t('helpText.Soccer.iui9vt')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.yomdc7')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.osi1eo')}</li>
          <li>{t('helpText.Soccer.snob7n')}</li>
          <li>{t('helpText.Soccer.g794xp')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.nimyuv')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.fdf56g')}</li>
          <li>
            {t('helpText.Soccer.evg8c9')}
            <ol style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.59o0fh')}</li>
              <li>{t('helpText.Soccer.nnoq93')}</li>
              <li>{t('helpText.Soccer.a0tioc')}</li>
            </ol>
          </li>
          <li>{t('helpText.Soccer.v9vzmq')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.9z67qn')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.svb7nl')}</li>
          <li>{t('helpText.Soccer.05pvxo')}</li>
          <li>{t('helpText.Soccer.mcj4jk')}</li>
          <li>{t('helpText.Soccer.uwdekr')}</li>
          <li>
            {t('helpText.Soccer.6s4xwt')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <br />
              <li>{t('helpText.Soccer.v0oucf')}</li>
              <li>{t('helpText.Soccer.ehzrfj')}</li>
              <li>{t('helpText.Soccer.wkkv4u')}</li>
              <li>{t('helpText.Soccer.7hw31l')}</li>
            </ul>
          </li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.qvs3cm')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.3pvlsb')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.7agx7c')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.x3b5i9')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.adfmgv')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.23odtb')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.0qdg1p')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.jqrk96')}</li>
          <li>{t('helpText.Soccer.l8ktos')}</li>
          <li>
            {t('helpText.Soccer.hutiu5')}
            <br />
            <br />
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
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>&nbsp;</td>
                  <td>{t('helpText.Soccer.3kiaa8')}</td>
                  <td>{t('helpText.Soccer.3vil6g')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.ogclji')}</td>
                  <td>1</td>
                  <td>1.61</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.rcqq8s')}</td>
                  <td>0</td>
                  <td>6.0</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.38j68p')}</td>
                  <td>&nbsp;</td>
                  <td>3.8</td>
                </tr>
              </tbody>
            </table>
            <br />
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>
                {t('helpText.Soccer.a9259y')}
                <ul style={{ listStyle: 'lower-roman' }}>
                  <li>{t('helpText.Soccer.pxp67k')}</li>
                  <li>{t('helpText.Soccer.trqgrq')}</li>
                  <li>{t('helpText.Soccer.t87x7m')}</li>
                </ul>
              </li>
              <li>
                {t('helpText.Soccer.9sjo6b')}
                <ul style={{ listStyle: 'lower-roman' }}>
                  <li>{t('helpText.Soccer.8wx6mp')}</li>
                  <li>{t('helpText.Soccer.4vasvd')}</li>
                  <li>{t('helpText.Soccer.vdg127')}</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.w3d13z')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.zmx8gw')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.8mms9h')}</li>
          <li>{t('helpText.Soccer.ci0qwo')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sg55zk')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.l6dkug')}</li>
          <li>{t('helpText.Soccer.qhgljm')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.l2c15o')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.a2jta4')}</li>
          <li>{t('helpText.Soccer.19aht9')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.q8bg5o')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.bgb5qh')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.fh65hw')}</li>
          <li>{t('helpText.Soccer.gme9gp')}</li>
          <li>{t('helpText.Soccer.4pvcfb')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.gjx3p9')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.0epoj6')}</li>
          <li>{t('helpText.Soccer.5n8srg')}</li>
          <li>{t('helpText.Soccer.r0jw8f')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.a2szm8')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.xw822b')}</li>
          <li>{t('helpText.Soccer.uaku4r')}</li>
          <li>{t('helpText.Soccer.gh1k2z')}</li>
        </ul>

        <p>
          <strong>{t('helpText.Soccer.r4uhrm')}</strong>
        </p>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.hwcuq9')}</li>
          <li>{t('helpText.Soccer.41hf8b')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.od14jj')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.6xuyi4')}</li>
          <li>{t('helpText.Soccer.am6u7z')}</li>
          <li>{t('helpText.Soccer.fx0eto')}</li>
          <li>{t('helpText.Soccer.3o0csm')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.uuiopt')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.d02b5h')}</li>
          <li>{t('helpText.Soccer.w7lnci')}</li>
          <li>{t('helpText.Soccer.ncugeh')}</li>
          <li>{t('helpText.Soccer.i1s5t9')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.yrp4t9')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.qtlq2p')}</li>
          <li>{t('helpText.Soccer.6kxyxd')}</li>
          <li>{t('helpText.Soccer.8iv0dd')}</li>
          <li>{t('helpText.Soccer.7v61sa')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.m1axdo')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.meue3p')}</li>
          <li>{t('helpText.Soccer.ygw6ho')}</li>
          <li>{t('helpText.Soccer.cb84db')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.yjo43h')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.1cjfzf')}</li>
          <li>{t('helpText.Soccer.1cjfzf1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.spjocp')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ysal3e')}</li>
          <li>{t('helpText.Soccer.cdfoaj')}</li>
          <li>{t('helpText.Soccer.h7aaw8')}</li>
          <ul style={{ listStyle: 'lower-roman' }}>
            <li>{t('helpText.Soccer.56ag8h')}</li>
            <li>{t('helpText.Soccer.9edm9u')}</li>
            <li>{t('helpText.Soccer.7exala')}</li>
          </ul>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.xbex14')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.odftek')}</li>
          <li>{t('helpText.Soccer.gcb43w')}</li>
          <li>{t('helpText.Soccer.cwgqr3')}</li>
          <ul style={{ listStyle: 'lower-roman' }}>
            <li>{t('helpText.Soccer.56ag8h')}</li>
            <li>{t('helpText.Soccer.9edm9u')}</li>
            <li>{t('helpText.Soccer.7exala')}</li>
          </ul>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.9bkzfc')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.o2h0zd')}</li>
          <li>{t('helpText.Soccer.lzrsxj')}</li>
          <li>{t('helpText.Soccer.jrcwlr')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.0b4zll')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.qsdcck')}</li>
          <li>{t('helpText.Soccer.69gdg8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.06khol')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.nexpn9')}</li>
          <li>{t('helpText.Soccer.nbwguh')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.k6j239')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.qaaugu')}</li>
          <li>{t('helpText.Soccer.sl4lqp')}</li>
          <li>
            {t('helpText.Soccer.vluvbq')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.xlfxqk')}</li>
              <li>{t('helpText.Soccer.c2wz3n')}</li>
              <li>{t('helpText.Soccer.ljhgfr')}</li>
              <li>{t('helpText.Soccer.bjn8e4')}</li>
              <li>{t('helpText.Soccer.g8o8di')}</li>
              <li>{t('helpText.Soccer.eocghr')}</li>
            </ul>
          </li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.2z89jr')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.u8tvlc')}</li>
          <li>
            {t('helpText.Soccer.qxr2zg')}
            <br />
            <br />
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
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.x85st1')}</td>
                  <td>{t('helpText.Soccer.3an70m')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.fvbwgh')}</td>
                  <td>{t('helpText.Soccer.rxy3lm')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.keppfy')}</td>
                  <td>{t('helpText.Soccer.nc00v9')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.zgju2g')}</td>
                  <td>{t('helpText.Soccer.2efqy8')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.oci67t')}</td>
                  <td>{t('helpText.Soccer.cj1l7s')}</td>
                </tr>
                <tr
                  style={{
                    backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                    color: theme === 'daily' ? '#5A6375' : '#ffffff',
                  }}
                >
                  <td>{t('helpText.Soccer.emiqea')}</td>
                  <td>{t('helpText.Soccer.ndi99m')}</td>
                </tr>
              </tbody>
            </table>
            <br />
          </li>
          <li>{t('helpText.Soccer.vermgb')}</li>
          <li>{t('helpText.Soccer.nt72qj')}</li>
          <li>{t('helpText.Soccer.jlg83e')}</li>
          <li>{t('helpText.Soccer.9zodjo')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou2')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou3')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c3')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou4')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c4')}</li>
          <li>{t('helpText.Soccer.pbls4m4')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou6')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c6')}</li>
          <li>{t('helpText.Soccer.pbls4m6')}</li>
          <li>{t('helpText.Soccer.r6bqwc6')}</li>
          <li>{t('helpText.Soccer.pasf4m6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou7')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c7')}</li>
          <li>{t('helpText.Soccer.pbls4m7')}</li>
          <li>{t('helpText.Soccer.r6bqwc7')}</li>
          <li>{t('helpText.Soccer.pasf4m7')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou8')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c8')}</li>
          <li>{t('helpText.Soccer.pbls4m8')}</li>
          <li>{t('helpText.Soccer.r6bqwc8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou9')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c9')}</li>
          <li>{t('helpText.Soccer.pbls4m9')}</li>
          <li>{t('helpText.Soccer.r6bqwc9')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou10')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c10')}</li>
          <li>{t('helpText.Soccer.pbls4m10')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou11')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c11')}</li>
          <li>{t('helpText.Soccer.pbls4m11')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou12')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c12')}</li>
          <li>{t('helpText.Soccer.pbls4m12')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou13')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c13')}</li>
          <li>{t('helpText.Soccer.pbls4m13')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou14')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c14')}</li>
          <li>{t('helpText.Soccer.pbls4m14')}</li>
          <ul style={{ listStyle: 'lower-roman' }}>
            <li>{t('helpText.Soccer.56ag8h14')}</li>
            <li>{t('helpText.Soccer.9edm9u14')}</li>
            <li>{t('helpText.Soccer.7exala14')}</li>
          </ul>
          <li>{t('helpText.Soccer.r7bz6c14')}</li>
          <li>{t('helpText.Soccer.p7bls4m14')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou15')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c15')}</li>
          <li>{t('helpText.Soccer.pbls4m15')}</li>
          <li>{t('helpText.Soccer.r7bz6c15')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sspjou16')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r6bz6c16')}</li>
          <li>{t('helpText.Soccer.pbls4m16')}</li>
          <li>{t('helpText.Soccer.r7bz6c16')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.cjx7eq')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.2b8zpe')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.2xke6n')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.gs9lui')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.wlkqwc')}</li>
          <li>{t('helpText.Soccer.n9vkv7')}</li>
          <li>{t('helpText.Soccer.4r1378')}</li>
          <li>{t('helpText.Soccer.lr7m7j')}</li>
          <li>{t('helpText.Soccer.5nohzm')}</li>
          <li>{t('helpText.Soccer.y6t3uc')}</li>
          <li>{t('helpText.Soccer.jz9qbs')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.axma3g')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.veitea')}</li>
          <li>{t('helpText.Soccer.f4l29w')}</li>
          <li>{t('helpText.Soccer.06djny')}</li>
          <li>{t('helpText.Soccer.wvtnbt')}</li>
          <li>{t('helpText.Soccer.zl8bhp')}</li>
          <li>{t('helpText.Soccer.h2xkq2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.58tzch')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.usjhcg')}</li>
          <li>{t('helpText.Soccer.1do1t2')}</li>
          <li>{t('helpText.Soccer.xjmevg')}</li>
          <li>{t('helpText.Soccer.1rgiug')}</li>
          <li>{t('helpText.Soccer.zl369a')}</li>
          <li>{t('helpText.Soccer.zyymp6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.s79inl')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.43vyb3')}</li>
          <li>{t('helpText.Soccer.58mk4n')}</li>
          <li>{t('helpText.Soccer.ll9xpj')}</li>
          <li>{t('helpText.Soccer.0gptyj')}</li>
          <li>{t('helpText.Soccer.sw2ocv')}</li>
          <li>{t('helpText.Soccer.ro742k')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.x29mj6')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.bncmn8')}</li>
          <li>{t('helpText.Soccer.k6t5my')}</li>
          <li>{t('helpText.Soccer.bulh1u')}</li>
          <li>{t('helpText.Soccer.z39a5h')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ahiuno')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.n3pwj6')}</li>
          <li>{t('helpText.Soccer.0cw5rn')}</li>
          <li>{t('helpText.Soccer.4g55yg')}</li>
          <li>{t('helpText.Soccer.quv3fm')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.k6krus')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.u79fib')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.fcd1zs')}</li>
          <li>{t('helpText.Soccer.2j54u8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.t3y8nq')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.bynpoi')}</li>
          <li>{t('helpText.Soccer.d6jrzl')}</li>
          <li>{t('helpText.Soccer.2zz5bj1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.lcs9qg')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.6rb1kz')}</li>
          <li>{t('helpText.Soccer.uv6svs')}</li>
          <li>{t('helpText.Soccer.2zz5bj')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.vqzuyq')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.q9vaiy')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.7jjm9w')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.a5vafc')}</li>
          <li>{t('helpText.Soccer.zwvx4g')}</li>
          <li>{t('helpText.Soccer.af869p')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht9')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye7')}</li>
          <li>{t('helpText.Soccer.7568zu')}</li>
          <li>{t('helpText.Soccer.c24vzj')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht91')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye71')}</li>
          <li>{t('helpText.Soccer.7568zu1')}</li>
          <li>{t('helpText.Soccer.c24vzj1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht92')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye72')}</li>
          <li>{t('helpText.Soccer.7568zu2')}</li>
          <li>{t('helpText.Soccer.c24vzj2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht93')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye73')}</li>
          <li>{t('helpText.Soccer.7568zu3')}</li>
          <li>{t('helpText.Soccer.c24vzj3')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht94')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye74')}</li>
          <li>{t('helpText.Soccer.7568zu4')}</li>
          <li>{t('helpText.Soccer.c24vzj4')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht95')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye75')}</li>
          <li>{t('helpText.Soccer.7568zu5')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht96')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye76')}</li>
          <li>{t('helpText.Soccer.7568zu6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht97')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye77')}</li>
          <li>{t('helpText.Soccer.7568zu7')}</li>
          <li>{t('helpText.Soccer.c24vzj7')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht98')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye78')}</li>
          <li>{t('helpText.Soccer.7568zu8')}</li>
          <li>{t('helpText.Soccer.c24vzj8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht99')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye79')}</li>
          <li>{t('helpText.Soccer.7568zu9')}</li>
          <li>{t('helpText.Soccer.c24vzj9')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht910')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye710')}</li>
          <li>{t('helpText.Soccer.7568zu10')}</li>
          <li>{t('helpText.Soccer.c24vzj10')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht911')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye711')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sz3ht912')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.724ye712')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.17okqf')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.t4kh2z')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.d90gr3')}</li>
          <li>{t('helpText.Soccer.yf6z8x')}</li>
          <li>{t('helpText.Soccer.m9cn8u')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.zsdaon')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.cz526r')}</li>
          <li>{t('helpText.Soccer.m3u0vt')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.7c91gb')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.dj9shk')}</li>
          <li>{t('helpText.Soccer.lpjjuc')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.9duwxk')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.1hxl26')}</li>
          <li>{t('helpText.Soccer.xycupa')}</li>
          <li>{t('helpText.Soccer.ugg6wi')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.jeydle')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.3qjbon')}</li>
          <li>{t('helpText.Soccer.ncdudf')}</li>
          <li>{t('helpText.Soccer.u0z913')}</li>
          <li>{t('helpText.Soccer.g70wil')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ecvdk4')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.hl6u1k')}</li>
          <li>{t('helpText.Soccer.yl2i68')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.19q6q1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.sc9837')}</li>
          <li>{t('helpText.Soccer.v3hpk7')}</li>
          <li>{t('helpText.Soccer.xc5vzj')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.bnuruw')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.fbuzwq')}</li>
          <li>{t('helpText.Soccer.fai9eo')}</li>
          <li>{t('helpText.Soccer.ltkzhv')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.vrb897')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.q2b1we')}</li>
          <li>{t('helpText.Soccer.pn4omn')}</li>
          <li>{t('helpText.Soccer.uhsbst')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.831dpf')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.usrdyc')}</li>
          <li>{t('helpText.Soccer.eli3qm')}</li>
          <li>{t('helpText.Soccer.r7qpjs')}</li>
          <li>{t('helpText.Soccer.9vgfml')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.inb7yq')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofpobe')}</li>
          <li>{t('helpText.Soccer.15m88s')}</li>
          <li>{t('helpText.Soccer.ad0hja')}</li>
          <li>{t('helpText.Soccer.l41dvc')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.inb7yq1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofpobe1')}</li>
          <li>{t('helpText.Soccer.15m88s1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.inb7yq2')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofpobe2')}</li>
          <li>{t('helpText.Soccer.15m88s2')}</li>
          <li>{t('helpText.Soccer.ad0hja2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.inb7yq3')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofpobe3')}</li>
          <li>{t('helpText.Soccer.15m88s3')}</li>
          <li>{t('helpText.Soccer.ad0hja3')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.inb7yq33')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ofpobe33')}</li>
          <li>{t('helpText.Soccer.15m88s33')}</li>
          <li>{t('helpText.Soccer.ad0hja33')}</li>
          <li>{t('helpText.Soccer.ad0hja333')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.5e9jgi')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.7smb19')}</li>
          <li>{t('helpText.Soccer.r57y0c')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.e0qlcs')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.k1clxr')}</li>
          <li>{t('helpText.Soccer.nqmzhj')}</li>
          <li>{t('helpText.Soccer.oakb8u')}</li>
          <li>{t('helpText.Soccer.2tqchz')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.jdh2xb')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.guxk4s')}</li>
          <li>
            {t('helpText.Soccer.y4uguw')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.1d16ad')}</li>
              <li>{t('helpText.Soccer.pktm0n')}</li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.4hxeft')}</li>
          <li>{t('helpText.Soccer.z02gqg')}</li>
          <li>{t('helpText.Soccer.3qa9hr')}</li>
          <li>{t('helpText.Soccer.4p6ctn')}</li>
          <li>{t('helpText.Soccer.83bmdo')}</li>
          <li>{t('helpText.Soccer.fa2xqf')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.l047hf')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.r4klkf')}</li>
          <li>{t('helpText.Soccer.dnpo7t')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.gu551g')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.vhbmve')}</li>
          <li>
            {t('helpText.Soccer.o0t9h8')}
            <ol style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.k285k9')}</li>
              <li>{t('helpText.Soccer.0ty1oj')}</li>
              <li>{t('helpText.Soccer.oj45yd')}</li>
            </ol>
          </li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ktkyuq')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ekptne')}</li>
          <li>{t('helpText.Soccer.6vy2gb')}</li>
          <li>{t('helpText.Soccer.d2erxi')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.f5qyau')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.0kyvwo')}</li>
          <li>{t('helpText.Soccer.mi808s')}</li>
          <li>{t('helpText.Soccer.ngcnzq')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.rq0qwq')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.sch7tb')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.47yr5r')}</li>
          <li>{t('helpText.Soccer.654q4y')}</li>
          <li>{t('helpText.Soccer.s6fr2w')}</li>
          <li>{t('helpText.Soccer.s6fr2w1')}</li>
          <li>{t('helpText.Soccer.s6fr2w2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.zqgma2')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.60c5us')}</li>
          <li>{t('helpText.Soccer.rtqujh')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.k56tit')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.vdtcdm')}</li>
          <li>{t('helpText.Soccer.j06wmi')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.a73l03')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.4m72pg')}</li>
          <li>{t('helpText.Soccer.efwqb5')}</li>
          <li>{t('helpText.Soccer.h7wzbj')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.af7xvk')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.5lxswr')}</li>
          <li>{t('helpText.Soccer.lyeqng')}</li>
          <li>{t('helpText.Soccer.0y66jh')}</li>
          <li>{t('helpText.Soccer.o0rcxi')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.dxpi0i')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ncouy8')}</li>
          <li>{t('helpText.Soccer.4b4l5f')}</li>
          <li>{t('helpText.Soccer.si2b0i')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.b5uyss')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.kd0rpq')}</li>
          <li>{t('helpText.Soccer.j87tw4')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.q77hju')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.dhgftf')}</li>
          <li>{t('helpText.Soccer.pfdtyw')}</li>
          <li>{t('helpText.Soccer.sc3icf')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.tc3oji')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.cbk7dq')}</li>
          <li>{t('helpText.Soccer.ni5yl5')}</li>
          <li>{t('helpText.Soccer.xm7098')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.iywi79')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.bfkj5o')}</li>
          <li>{t('helpText.Soccer.7k903x')}</li>
          <li>{t('helpText.Soccer.8gyhle')}</li>
          <li>{t('helpText.Soccer.7vo7or')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.07n8ld')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.t6kmfs')}</li>
          <li>{t('helpText.Soccer.d50pgg')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw')}</li>
          <li>
            {t('helpText.Soccer.rw3gbr')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.3qaq5x')}</li>
              <li>{t('helpText.Soccer.ofyjla')}</li>
              <li>{t('helpText.Soccer.7l7x2v')}</li>
            </ul>
          </li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw1')}</li>
          <li>{t('helpText.Soccer.rw3gbr1')}</li>
          <li>{t('helpText.Soccer.3qaq5x1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw2')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw2')}</li>
          <li>{t('helpText.Soccer.rw3gbr2')}</li>
          <li>{t('helpText.Soccer.3qaq5x2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw3')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw3')}</li>
          <li>{t('helpText.Soccer.rw3gbr3')}</li>
          <li>{t('helpText.Soccer.3qaq5x3')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw4')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw4')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw5')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw5')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw6')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw7')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw7')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw8')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p2lhxw9')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ww3vxw9')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.so3lg7')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.kf6nsl')}</li>
          <li>{t('helpText.Soccer.s7pp4e')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ikmm28')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.1pcskc')}</li>
          <li>{t('helpText.Soccer.tynrlt')}。</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.97jexj')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.bdmb33')}</li>
          <li>{t('helpText.Soccer.26ofyg')}</li>
          <li>{t('helpText.Soccer.qibkpf')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.pibw1g')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.joyn6e')}</li>
          <li>{t('helpText.Soccer.vmhsv2')}</li>
          <li>{t('helpText.Soccer.snnwhf')}</li>
          <li>{t('helpText.Soccer.evd4vj')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.0u55v3')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.8ojjzj')}</li>
          <li>{t('helpText.Soccer.vv5u75')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.78tqdt')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.dcx2nt')}</li>
          <li>{t('helpText.Soccer.93wxd6')}</li>
          <li>{t('helpText.Soccer.dh5ld2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.gfrtm5')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.0dsu7w')}</li>
          <li>{t('helpText.Soccer.emn0mr')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.t7mzst')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.3570yq')}</li>
        </ul>

        <div className="sbk-rules-title">{t('helpText.Soccer.g0wdi3')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.p6giuz')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.884w5f')}</li>
          <li>{t('helpText.Soccer.8xoyl6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ubu489')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.nwkdmg')}</li>
          <li>{t('helpText.Soccer.p26eqe')}</li>
          <li>{t('helpText.Soccer.3nj4e5')}</li>
          <li>{t('helpText.Soccer.e0yt9f')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.fwkq25')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.xhuk0m')}</li>
          <li>{t('helpText.Soccer.p8zps7')}</li>
          <li>
            {t('helpText.Soccer.ooym6j')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.0bflm4')}</li>
              <li>{t('helpText.Soccer.sb4m6b')}</li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.i11o0d')}</li>
          <li>{t('helpText.Soccer.ialcuo')}</li>
          <li>{t('helpText.Soccer.r8fmyy')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.astc8j')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.v5gteh')}</li>
          <li>{t('helpText.Soccer.tifb3d')}</li>
          <li>
            {t('helpText.Soccer.ynstw8')}
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.eq8c7f')}</li>
              <li>{t('helpText.Soccer.rxtoch')}</li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.e2xjt4')}</li>
          <li>{t('helpText.Soccer.2delcj')}</li>
          <li>{t('helpText.Soccer.5s18s9')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ywccjk')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.9gb26b')}</li>
          <li>{t('helpText.Soccer.rv66lk')}</li>
          <li>{t('helpText.Soccer.fos3eo')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.htouio')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.a1doum')}</li>
          <li>{t('helpText.Soccer.qnokx8')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.bjuo3d')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.cfq8qg')}</li>
          <li>{t('helpText.Soccer.kfnxzs')}</li>
          <li>{t('helpText.Soccer.ms7mir')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d1')}</li>
          <li>{t('helpText.Soccer.cqetlf1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p2')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d2')}</li>
          <li>{t('helpText.Soccer.cqetlf2')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p3')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d3')}</li>
          <li>{t('helpText.Soccer.cqetlf3')}</li>
          <li>
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.eq8c7f3')}</li>
              <li>{t('helpText.Soccer.rxtoch3')}</li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.sdaacq3')}</li>
          <li>{t('helpText.Soccer.fasads3')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p4')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d4')}</li>
          <li>{t('helpText.Soccer.cqetlf4')}</li>
          <li>
            <ul style={{ listStyle: 'lower-alpha' }}>
              <li>{t('helpText.Soccer.eq8c7f4')}</li>
              <li>{t('helpText.Soccer.rxtoch4')}</li>
              <li>{t('helpText.Soccer.sdaxaq4')}</li>
              <li>{t('helpText.Soccer.wedaqq4')}</li>
              <li>{t('helpText.Soccer.adwsaq4')}</li>
              <li>{t('helpText.Soccer.fsaxes4')}</li>
            </ul>
          </li>
          <li>{t('helpText.Soccer.qwaad4')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p5')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d5')}</li>
          <li>{t('helpText.Soccer.cqetlf5')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p6')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d6')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.v7un0p7')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ca3t0d7')}</li>
          <li>{t('helpText.Soccer.cqetlf7')}</li>
          <li>{t('helpText.Soccer.eq8c7f7')}</li>
          <li>{t('helpText.Soccer.rxtoch7')}</li>
          <li>{t('helpText.Soccer.sdaxaq7')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.bldhdm')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.nms01r')}</li>
          <li>{t('helpText.Soccer.8ukgch')}</li>
          <li>{t('helpText.Soccer.nflorc')}</li>
          <li>{t('helpText.Soccer.allemk')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.3ppqki')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ip78as')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.3ppqki1')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ip78as2')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.98fxsl')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.wxttcw')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.3tauxi')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.lieevd')}</li>
          <li>{t('helpText.Soccer.arx7n2')}</li>
          <li>{t('helpText.Soccer.kzgdwf')}</li>
          <li>{t('helpText.Soccer.0fn87e')}</li>
          <li>{t('helpText.Soccer.fx7fuy')}</li>
          <li>{t('helpText.Soccer.ivbhij')}</li>
          <li>{t('helpText.Soccer.xzlx5g')}</li>
        </ul>
        <br />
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
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.se4lwh')}</td>
              <td>{t('helpText.Soccer.ho6v0l')}</td>
              <td>{t('helpText.Soccer.nk6u7d')}</td>
              <td>{t('helpText.Soccer.jrlal9')}</td>
              <td>{t('helpText.Soccer.tq1geq')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.spy8xe')}</td>
              <td>90</td>
              <td>3</td>
              <td>93</td>
              <td>{t('helpText.Soccer.l55m2b')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.3cau7a')}</td>
              <td>85</td>
              <td>0</td>
              <td>85</td>
              <td>{t('helpText.Soccer.32qo21')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.77tgt4')}</td>
              <td>82</td>
              <td>5</td>
              <td>87</td>
              <td>{t('helpText.Soccer.yf66zg')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.lw1tvu')}</td>
              <td>79</td>
              <td>15</td>
              <td>94</td>
              <td>{t('helpText.Soccer.0nvbvp')}</td>
            </tr>
            <tr
              style={{
                backgroundColor: theme === 'daily' ? '#ffffff' : '#333333',
                color: theme === 'daily' ? '#5A6375' : '#ffffff',
              }}
            >
              <td>{t('helpText.Soccer.n1a5sn')}</td>
              <td>79</td>
              <td>9</td>
              <td>88</td>
              <td>{t('helpText.Soccer.dk7fxf')}</td>
            </tr>
          </tbody>
        </table>
        <br />
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ss8t2v')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.su7p6c')}</li>
          <li>{t('helpText.Soccer.e8e93k')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ruwsjc')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.n24t79')}</li>
          <li>{t('helpText.Soccer.3p9ss8')}</li>
          <li>{t('helpText.Soccer.l1ucif')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.vlq4ac')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ashe2c')}</li>
          <li>{t('helpText.Soccer.sx09si')}</li>
          <li>{t('helpText.Soccer.j3xomm')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.yt5dcg')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.vxg774')}</li>
          <li>{t('helpText.Soccer.xbcm9p')}</li>
          <li>{t('helpText.Soccer.twigyl')}</li>
          <li>{t('helpText.Soccer.5ephlc')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.gkh2es')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.3lixj6')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.i7m2hm')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.a005c7')}</li>
          <li>{t('helpText.Soccer.jecbbr')}</li>
          <li>{t('helpText.Soccer.kkhvcm')}</li>
          <li>{t('helpText.Soccer.0bmh2b')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.eksujm')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.plii9h')}</li>
          <li>{t('helpText.Soccer.fa9l1p')}</li>
          <li>{t('helpText.Soccer.ii1e8f')}</li>
          <li>{t('helpText.Soccer.3xbiyl')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.qgiqeo')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.6kc6lp')}</li>
          <li>{t('helpText.Soccer.1hswpl')}</li>
          <li>{t('helpText.Soccer.w4pp2x')}</li>
          <li>{t('helpText.Soccer.c5jbkj')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.pb1fuf')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.37w1kw')}</li>
          <li>{t('helpText.Soccer.3qo1xi')}</li>
          <li>{t('helpText.Soccer.276p2h')}</li>
          <li>{t('helpText.Soccer.ijlhsf')}</li>
          <li>{t('helpText.Soccer.z2kdvj')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.wkvmpg')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.yv997n')}</li>
          <li>{t('helpText.Soccer.7we1y9')}</li>
          <li>{t('helpText.Soccer.9c5b7k')}</li>
          <li>{t('helpText.Soccer.16akfb')}</li>
          <li>{t('helpText.Soccer.2ny6ae')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.jekm5i')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.foaa3o')}</li>
          <li>{t('helpText.Soccer.ot1yq2')}</li>
          <li>{t('helpText.Soccer.rad4c2')}</li>
          <li>{t('helpText.Soccer.br2reg')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.xe12ld')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.2hesyk')}</li>
          <li>{t('helpText.Soccer.y3tv01')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.0fff58')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.smnh4c')}</li>
          <li>{t('helpText.Soccer.gwpwip')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.dgl757')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.1g1lnn')}</li>
          <li>{t('helpText.Soccer.p38vup')}</li>
          <li>{t('helpText.Soccer.624jke')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.djv0ne')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.5dfd2f')}</li>
          <li>{t('helpText.Soccer.j08vjf')}</li>
          <li>{t('helpText.Soccer.ihb5ia')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.7k027r')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.y9wu4e')}</li>
          <li>{t('helpText.Soccer.bjoogr')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.rwk767')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ggs2sa')}</li>
          <li>{t('helpText.Soccer.wzzvw8')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.0biq39')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.eh8izn')}</li>
          <li>{t('helpText.Soccer.ubxkyj')}</li>
          <li>{t('helpText.Soccer.ivmpek')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.crhuix')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.p8uo99')}</li>
          <li>{t('helpText.Soccer.5pfjhj')}</li>
          <li>{t('helpText.Soccer.lbrczu')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.dks6ln')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.emrtre')}</li>
          <li>{t('helpText.Soccer.cpecfp')}</li>
          <li>{t('helpText.Soccer.omkw2i')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.yolq5l')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.l6h08l')}</li>
          <li>{t('helpText.Soccer.fau2r5')}</li>
          <li>{t('helpText.Soccer.gg4uj6')}</li>
          <li>{t('helpText.Soccer.rh3cj8')}</li>
          <li>{t('helpText.Soccer.v1wto7')}</li>
          <li>{t('helpText.Soccer.aox9va')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.8p3c0c')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.pmqifi')}</li>
          <li>{t('helpText.Soccer.zeam63')}</li>
          <li>{t('helpText.Soccer.0z7iv5')}</li>
          <li>{t('helpText.Soccer.i11y1k')}</li>
          <li>{t('helpText.Soccer.y4g2gm')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.i8x2ax')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.o1l4dk')}</li>
          <li>{t('helpText.Soccer.pow1l8')}</li>
          <li>{t('helpText.Soccer.nbsmoj')}</li>
          <li>{t('helpText.Soccer.64paer')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.azplua')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.qx208m')}</li>
          <li>{t('helpText.Soccer.lx69k8')}</li>
          <li>{t('helpText.Soccer.gmbnje')}</li>
          <li>{t('helpText.Soccer.6mynor')}</li>
          <li>{t('helpText.Soccer.6mynor1')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.l36n9s')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.yynu5w')}</li>
          <li>{t('helpText.Soccer.zmyvd1')}</li>
          <li>{t('helpText.Soccer.pg16el')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.hrvnej')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.z72w56')}</li>
          <li>{t('helpText.Soccer.fs469w')}</li>
          <li>{t('helpText.Soccer.vctkyf')}</li>
          <li>{t('helpText.Soccer.vad3qd')}</li>
        </ul>
        <div className="sbk-rules-title">{t('helpText.Soccer.ea2ubq')}</div>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.lvrayp')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.aghbqg')}</li>
          <li>{t('helpText.Soccer.yalmre')}</li>
          <li>{t('helpText.Soccer.gdedcd')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.cmrguh')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.22v3ps')}</li>
          <li>{t('helpText.Soccer.d4h7sd')}</li>
          <li>{t('helpText.Soccer.13yqkh')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.3ynge4')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.ryssyl')}</li>
          <li>{t('helpText.Soccer.ffua89')}</li>
          <li>{t('helpText.Soccer.ve907o')}</li>
          <li>{t('helpText.Soccer.u9l5ij')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.munehs')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.rdl08b')}</li>
          <li>{t('helpText.Soccer.xlzzny')}</li>
          <li>{t('helpText.Soccer.78j205')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.il9gxm')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.271qo1')}</li>
          <li>{t('helpText.Soccer.lcg8dx')}</li>
          <li>{t('helpText.Soccer.1tijgr')}</li>
          <ul style={{ listStyle: 'circle' }}>
            <li>{t('helpText.Soccer.nzcnfq')}</li>
            <li>{t('helpText.Soccer.ipr5vr')}</li>
          </ul>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.ohr1hi')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.9fkitp')}</li>
          <li>{t('helpText.Soccer.oenuk4')}</li>
          <li>{t('helpText.Soccer.el0ebm')}</li>
          <ul style={{ listStyle: 'circle' }}>
            <li>{t('helpText.Soccer.erecm6')}</li>
            <li>{t('helpText.Soccer.3kvylf')}</li>
            <li>{t('helpText.Soccer.o3v9gb')}</li>
          </ul>
          <li>{t('helpText.Soccer.ep548g')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.5gc2sn')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.jj1p6i')}</li>
          <li>{t('helpText.Soccer.nvtcw9')}</li>
          <li>{t('helpText.Soccer.y5bbjj')}</li>
          <ul style={{ listStyle: 'circle' }}>
            <li>{t('helpText.Soccer.h5x748')}</li>
            <li>{t('helpText.Soccer.esv6dg')}</li>
            <li>{t('helpText.Soccer.vob9as')}</li>
          </ul>
          <li>{t('helpText.Soccer.a4eae5')}</li>
        </ul>
        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.hcmzt9')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.u4eemn')}</li>
          <li>{t('helpText.Soccer.z6az4c')}</li>
          <li>{t('helpText.Soccer.mnkq6g')}</li>
        </ul>

        <div className="sbk-rules-title">
          <strong>{t('helpText.Soccer.kodb8u')}</strong>
        </div>
        <ul style={{ listStyle: 'decimal' }}>
          <li>{t('helpText.Soccer.b4903r')}</li>
          <li>{t('helpText.Soccer.6jua5m')}</li>
          <li>{t('helpText.Soccer.6xf0hh')}</li>
          <li>{t('helpText.Soccer.7c9flc')}</li>
          <li>{t('helpText.Soccer.bj7w46')}</li>
        </ul>
      </div>
    </div>
  )
}
