import CarouselController from './CarouselController';

export default function Home() {
  return (
    <>
      <header className="topbar">
          <a className="brand" href="#home" aria-label="泡泡爪印宠物洗护首页">
            <span className="brand-mark">爪</span>
            <span>泡泡爪印</span>
          </a>
          <nav className="nav" aria-label="主导航">
            <a href="#services">服务</a>
            <a href="#studio">环境</a>
            <a href="#packages">套餐</a>
            <a href="#process">流程</a>
            <a href="#location">地址</a>
            <a href="#booking">预约</a>
          </nav>
          <a className="nav-cta" href="#booking">立即预约</a>
        </header>
      
        <main>
          <section className="hero" id="home" aria-label="宠物洗护首屏">
            <div className="hero-inner">
              <p className="eyebrow">当天可约 · 小型犬猫友好 · 可视化洗护</p>
              <h1>宠物洗护，干净到会发光。</h1>
              <p>从基础清洁到皮毛护理、造型修剪和护理报告，为每一只宠物定制舒适、低压力的洗护体验。</p>
              <div className="hero-actions">
                <a className="button" href="#booking">预约到店</a>
                <a className="button secondary" href="#packages">查看套餐</a>
              </div>
              <div className="stats" aria-label="门店亮点">
                <div className="stat">
                  <strong>45 min</strong>
                  <span>小型犬快洗参考时长</span>
                </div>
                <div className="stat">
                  <strong>1 对 1</strong>
                  <span>专属美容师接待</span>
                </div>
                <div className="stat">
                  <strong>28°C</strong>
                  <span>恒温烘干护理区</span>
                </div>
              </div>
            </div>
          </section>
      
          <section id="services">
            <div className="section-head">
              <h2>把洗护拆成宠物真正需要的环节</h2>
              <p>不用“流水线式”处理。美容师会先评估皮肤、毛结和情绪状态，再选择适合的清洁力度与护理用品。</p>
            </div>
            <div className="service-grid">
              <article className="card">
                <div className="icon">泡</div>
                <h3>深层清洁</h3>
                <p>温和沐浴、耳道清洁、足底护理、肛门腺检查，适合日常到店维护。</p>
              </article>
              <article className="card">
                <div className="icon">梳</div>
                <h3>皮毛护理</h3>
                <p>针对浮毛、打结、干燥和敏感肌做护理，减少拉扯，让吹干更舒服。</p>
              </article>
              <article className="card">
                <div className="icon">剪</div>
                <h3>精致造型</h3>
                <p>脸部修圆、脚型修整、腹底线条和季节造型，兼顾美观与日常打理。</p>
              </article>
            </div>
          </section>
      
          <section className="band" id="studio">
            <div className="section-head">
              <h2>店内环境一眼看清</h2>
              <p>从接待、洗护、造型到烘干休息，每个区域都保持独立、整洁和低压力动线。</p>
            </div>
            <div className="studio-showcase" aria-label="店内区域轮播">
              <div className="carousel">
                <div className="carousel-track">
                  <article className="carousel-slide">
                    <img src="/assets/studio-reception.png" alt="宠物洗护门店接待区" />
                    <div className="slide-caption">
                      <span>Reception</span>
                      <h3>明亮接待区</h3>
                      <p>到店先完成需求沟通、体型确认和护理建议，减少宠物等待时间。</p>
                    </div>
                  </article>
                  <article className="carousel-slide">
                    <img src="/assets/studio-bathing-area.png" alt="宠物洗护浴缸区" />
                    <div className="slide-caption">
                      <span>Bath Spa</span>
                      <h3>分区洗护区</h3>
                      <p>独立浴缸、恒温水流和分区清洁流程，让洗护更稳定舒适。</p>
                    </div>
                  </article>
                  <article className="carousel-slide">
                    <img src="/assets/studio-styling-area.png" alt="宠物美容修剪区" />
                    <div className="slide-caption">
                      <span>Styling</span>
                      <h3>美容修剪区</h3>
                      <p>工具按流程摆放，适合基础修整、精修造型和日常毛发维护。</p>
                    </div>
                  </article>
                  <article className="carousel-slide">
                    <img src="/assets/studio-rest-area.png" alt="宠物烘干休息区" />
                    <div className="slide-caption">
                      <span>Dry & Rest</span>
                      <h3>烘干休息区</h3>
                      <p>低噪烘干与独立休息位，避免不同宠物互相干扰。</p>
                    </div>
                  </article>
                </div>
                <div className="carousel-controls" aria-label="轮播控制">
                  <button className="carousel-button" type="button" data-carousel-prev aria-label="上一张">‹</button>
                  <button className="carousel-button" type="button" data-carousel-next aria-label="下一张">›</button>
                </div>
              </div>
              <div className="carousel-dots" aria-label="轮播分页">
                <button className="carousel-dot active" type="button" data-carousel-dot="0" aria-label="显示接待区"></button>
                <button className="carousel-dot" type="button" data-carousel-dot="1" aria-label="显示洗护区"></button>
                <button className="carousel-dot" type="button" data-carousel-dot="2" aria-label="显示美容区"></button>
                <button className="carousel-dot" type="button" data-carousel-dot="3" aria-label="显示休息区"></button>
              </div>
            </div>
          </section>
      
          <section className="band" id="packages">
            <div className="section-head">
              <h2>热门洗护套餐</h2>
              <p>价格按体型、毛量和毛结情况微调，预约后会先确认宠物状态再开始服务。</p>
            </div>
            <div className="price-grid">
              <article className="price-card">
                <h3>基础清爽洗</h3>
                <div className="price"><span>¥</span><strong>88</strong><span>起</span></div>
                <ul>
                  <li>温和沐浴与基础吹干</li>
                  <li>耳道、眼周、足底清洁</li>
                  <li>指甲修剪与足毛整理</li>
                </ul>
                <a className="button secondary" href="#booking">选择套餐</a>
              </article>
              <article className="price-card featured">
                <span className="tag">最受欢迎</span>
                <h3>舒缓护理洗</h3>
                <div className="price"><span>¥</span><strong>158</strong><span>起</span></div>
                <ul>
                  <li>低敏洗护与毛发护理</li>
                  <li>除浮毛、开结与护理喷雾</li>
                  <li>洗护后皮毛状态反馈</li>
                </ul>
                <a className="button" href="#booking">选择套餐</a>
              </article>
              <article className="price-card">
                <h3>精修造型洗</h3>
                <div className="price"><span>¥</span><strong>238</strong><span>起</span></div>
                <ul>
                  <li>全套清洁护理流程</li>
                  <li>脸部、身体、脚型修剪</li>
                  <li>造型建议与居家护理提醒</li>
                </ul>
                <a className="button secondary" href="#booking">选择套餐</a>
              </article>
            </div>
          </section>
      
          <section id="areas">
            <div className="section-head">
              <h2>四个功能区，对应四种照护状态</h2>
              <p>展示图覆盖顾客最关心的环境细节：是否干净、是否分区、是否方便观察，以及宠物能否安静等待。</p>
            </div>
            <div className="area-grid">
              <article className="area-card">
                <img src="/assets/studio-reception.png" alt="接待咨询区域" />
                <div>
                  <h3>接待咨询</h3>
                  <p>预约确认、护理沟通、用品陈列都集中在入口区域。</p>
                </div>
              </article>
              <article className="area-card">
                <img src="/assets/studio-bathing-area.png" alt="洗护浴缸区域" />
                <div>
                  <h3>洗护浴缸</h3>
                  <p>防滑台面与恒温设备，适合不同体型宠物清洁。</p>
                </div>
              </article>
              <article className="area-card">
                <img src="/assets/studio-styling-area.png" alt="美容修剪区域" />
                <div>
                  <h3>美容修剪</h3>
                  <p>修剪、梳理和造型在同一区域完成，工具清晰可见。</p>
                </div>
              </article>
              <article className="area-card">
                <img src="/assets/studio-rest-area.png" alt="烘干休息区域" />
                <div>
                  <h3>烘干休息</h3>
                  <p>完成洗护后独立等待，减少噪音和互相打扰。</p>
                </div>
              </article>
            </div>
          </section>
      
          <section id="process">
            <div className="process">
              <div className="process-panel">
                <h2>洗护过程清楚可见，宠物状态随时同步。</h2>
                <p>到店后先沟通需求，服务中留意宠物情绪，结束后给出毛发、皮肤和居家护理建议。</p>
              </div>
              <div className="steps">
                <article className="step">
                  <span className="step-number">01</span>
                  <div>
                    <h3>入店评估</h3>
                    <p>确认品种、体型、毛结、皮肤状态和过往洗护习惯。</p>
                  </div>
                </article>
                <article className="step">
                  <span className="step-number">02</span>
                  <div>
                    <h3>分区洗护</h3>
                    <p>按耳、眼、爪、身体和毛发状态分区处理，降低刺激。</p>
                  </div>
                </article>
                <article className="step">
                  <span className="step-number">03</span>
                  <div>
                    <h3>交付反馈</h3>
                    <p>完成后同步照片、护理记录和下一次建议洗护周期。</p>
                  </div>
                </article>
              </div>
            </div>
          </section>
      
          <section id="location">
            <div className="location-wrap">
              <div className="location-visual">
                <img src="/assets/location-map-ai.png" alt="泡泡爪印门店位置插画" />
                <div className="pin-card">
                  <strong>天津南开悦府家园店</strong>
                  <span>靠近天津南开大悦城，周边停车与商圈动线清楚。</span>
                </div>
              </div>
              <div className="address-panel">
                <p className="eyebrow">到店地址</p>
                <h2>洗护前后顺路逛商圈，接送更省心。</h2>
                <p className="address-main">天津市南开区悦府家园</p>
                <div className="address-list">
                  <div className="address-item">
                    <span className="address-icon">近</span>
                    <span>邻近天津南开大悦城、服装街、南开二马路，导航搜索“悦府家园”即可到达。</span>
                  </div>
                  <div className="address-item">
                    <span className="address-icon">停</span>
                    <span>建议提前 10 分钟到店，周边商圈车位较多，节假日请预留停车时间。</span>
                  </div>
                  <div className="address-item">
                    <span className="address-icon">时</span>
                    <span>营业时间：周一至周日 10:00 - 20:30，晚间洗护请提前预约。</span>
                  </div>
                </div>
                <div className="address-actions">
                  <a className="button" href="#booking">预约到店</a>
                  <a className="button secondary" href="https://map.baidu.com/search/%E5%A4%A9%E6%B4%A5%E5%B8%82%E5%8D%97%E5%BC%80%E5%8C%BA%E6%82%A6%E5%BA%9C%E5%AE%B6%E5%9B%AD" target="_blank" rel="noopener">打开导航</a>
                </div>
              </div>
            </div>
          </section>
      
          <section className="band" id="booking">
            <div className="booking">
              <div className="booking-copy">
                <h2>给小家伙排一个舒服的洗护时间。</h2>
                <p>填写信息后，门店会在营业时间内确认可预约档期。急单建议直接电话联系。</p>
                <div className="contact-line">
                  <span>电话：400-618-2026</span>
                  <span>营业：周一至周日 10:00 - 20:30</span>
                  <span>地址：天津市南开区悦府家园</span>
                </div>
              </div>
              <form>
                <div className="fields">
                  <label>
                    宠物昵称
                    <input type="text" name="pet-name" placeholder="例如：豆豆" />
                  </label>
                  <label>
                    联系电话
                    <input type="tel" name="phone" placeholder="请输入手机号" />
                  </label>
                  <label>
                    宠物类型
                    <select name="pet-type">
                      <option>小型犬</option>
                      <option>中大型犬</option>
                      <option>猫咪</option>
                      <option>其他</option>
                    </select>
                  </label>
                  <label>
                    预约套餐
                    <select name="package">
                      <option>舒缓护理洗</option>
                      <option>基础清爽洗</option>
                      <option>精修造型洗</option>
                      <option>到店评估后决定</option>
                    </select>
                  </label>
                  <label className="full">
                    期望到店时间
                    <input type="datetime-local" name="preferred-time" />
                  </label>
                  <label className="full">
                    备注
                    <textarea name="notes" placeholder="可填写毛结、皮肤敏感、怕吹风等情况"></textarea>
                  </label>
                </div>
                <button className="button" type="submit">提交预约</button>
              </form>
            </div>
          </section>
        </main>
      
        <footer>
          <span>© 2026 泡泡爪印宠物洗护</span>
          <span>科学清洁 · 温柔护理 · 可视化服务</span>
        </footer>
      <CarouselController />
    </>
  );
}
