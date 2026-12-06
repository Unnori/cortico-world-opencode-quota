/**
 * OpenCode 额度面板（Unnori 手账票据与 240° 精密弧形仪表主题）：
 * - 单层票据卡 + 虚线撕口分隔（无盒中盒嵌套），全面追随 Cortico / Coopanion 宿主主题与 --accent 亮度对比度
 * - 每把独立 Key 展示三枚 240° 弧形仪表（含弧上告警刻度、三窗口低饱和分类点缀与宿主语义状态色）
 * - 去边框编辑感月度趋势标尺画布，支持滚轮缩放、左键拖动平移、双击还原与悬停十字读数
 * - 零运行时 cortico/* 导入、零 innerHTML、零 document.body、全部图标来自本地 Phosphor Duotone 子集
 */
import type { Language } from 'cortico/core/language.ts';
import type { WebUiClientBundle, WebUiPanelContext } from 'cortico/web/shared/client-panel.ts';
import type { DisplayMode, Window } from '../config.ts';
import enLocale from '../locales/en.json' with { type: 'json' };
import zhLocale from '../locales/zh.json' with { type: 'json' };
import { svgIcon } from './icons.ts';
import { QUOTA_PANEL, type ManagedKeyInfo, type MonthlySeries, type QuotaSnapshot, type SourceSnapshot } from './protocol.ts';

const WINDOWS: readonly Window[] = ['rolling', 'weekly', 'monthly'];
const CONFIG_GROUP_ID = 'world:opencode-quota';
const DISPLAY_MODE_KEY = 'worlds.opencode-quota.displayMode';
const SVG_NS = 'http://www.w3.org/2000/svg';

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const MIN_VIEW_SPAN_MS = 6 * HOUR_MS;
const LEADIN_GAP_MS = 6 * HOUR_MS;

// 240° 精密弧形仪表几何常量（圆心 (78, 68)，半径 52，150° → 390°）
const DIAL_W = 156;
const DIAL_H = 112;
const DIAL_CX = 78;
const DIAL_CY = 68;
const DIAL_R = 52;
const DIAL_START_DEG = 150;
const DIAL_SWEEP_DEG = 240;
const DIAL_ARC_LEN = 2 * Math.PI * DIAL_R * (DIAL_SWEEP_DEG / 360);
const DIAL_ARC_PATH = describeArcPath(DIAL_CX, DIAL_CY, DIAL_R, DIAL_START_DEG, DIAL_START_DEG + DIAL_SWEEP_DEG);

// 月度趋势折线画布几何常量
const VIEW_W = 680;
const VIEW_H = 168;
const PAD_L = 42;
const PAD_R = 50;
const PAD_T = 22;
const PAD_B = 12;
const PLOT_W = VIEW_W - PAD_L - PAD_R;
const PLOT_H = VIEW_H - PAD_T - PAD_B;

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const KEY_TONES = ['lavender', 'sky', 'sakura', 'mint', 'amber'] as const;
const WINDOW_TONE: Record<Window, 'sky' | 'lavender' | 'mint'> = {
  rolling: 'sky',
  weekly: 'lavender',
  monthly: 'mint',
};

type Severity = 'ok' | 'mid' | 'warn' | 'limit';
type CardStatus = Severity | 'error' | 'idle';
type LocaleMap = Record<string, string>;

function describeArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const sRad = (startDeg * Math.PI) / 180;
  const eRad = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(sRad);
  const y1 = cy + r * Math.sin(sRad);
  const x2 = cx + r * Math.cos(eRad);
  const y2 = cy + r * Math.sin(eRad);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function polarPoint(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function isZhLanguage(lang: Language | string): boolean {
  return lang === 'zh' || lang === 'zh-Hant';
}

function fmt(template: string, vars?: Readonly<Record<string, string | number>>): string {
  if (!vars) return template;
  return template.replace(/\{([A-Za-z0-9_.-]+)\}/g, (raw, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : raw,
  );
}

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value * 10) / 10));
}

function formatPercent(value: number): string {
  const clean = Math.round(value * 10) / 10;
  return Number.isInteger(clean) ? String(clean) : String(clean);
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatShortMD(ms: number): string {
  const d = new Date(ms);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function formatHM(ms: number): string {
  const d = new Date(ms);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function formatMDHM(ms: number): string {
  return `${formatShortMD(ms)} ${formatHM(ms)}`;
}

function formatLocalDate(ms: number, zh: boolean): string {
  const d = new Date(ms);
  return zh ? `${d.getMonth() + 1}月${d.getDate()}日` : `${EN_MONTHS[d.getMonth()]} ${d.getDate()}`;
}

function formatDuration(ms: number, underOneMin: string): string {
  const minutes = Math.floor(ms / 60_000);
  if (minutes < 1) return underOneMin;
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 48) return `${hours}h ${pad2(minutes % 60)}m`;
  return `${Math.floor(hours / 24)}d ${hours % 24}h`;
}

function severityOf(used: number, alertAt: number, status: 'ok' | 'rate-limited'): Severity {
  if (used >= 100 || status === 'rate-limited') return 'limit';
  if (used >= alertAt) return 'warn';
  if (used >= Math.min(alertAt, 50)) return 'mid';
  return 'ok';
}

function worstSeverity(severities: readonly Severity[]): Severity {
  const rank: Record<Severity, number> = { ok: 0, mid: 1, warn: 2, limit: 3 };
  let worst: Severity = 'ok';
  for (const sev of severities) {
    if (rank[sev] > rank[worst]) worst = sev;
  }
  return worst;
}

function parseRgbChannels(raw: string): [number, number, number] | null {
  const s = raw.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split('').map((c) => c + c).join('') : hex[1];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const rgb = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)/.exec(s);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const lin = (v: number) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** 适配宿主多套官方主题与形象衍生主题的 --accent 亮度差异，动态设置实心主按钮前景色。 */
function syncHostAccentContrast(doc: Document, hostRoot: HTMLElement): void {
  const win = doc.defaultView;
  if (!win) return;
  const accent = win.getComputedStyle(doc.documentElement).getPropertyValue('--accent');
  const rgb = parseRgbChannels(accent);
  hostRoot.style.setProperty(
    '--un-ocq-host-on-accent',
    rgb && relativeLuminance(rgb) > 0.44 ? 'var(--on-accent, #111820)' : '#ffffff',
  );
}

function svgEl<K extends keyof SVGElementTagNameMap>(
  doc: Document,
  tag: K,
  attrs: Record<string, string | number> = {},
  text?: string,
): SVGElementTagNameMap[K] {
  const el = doc.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  if (text !== undefined) el.textContent = text;
  return el;
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

interface AxisTick {
  ts: number;
  ratio: number;
  label: string;
  cls: string;
  grid?: boolean;
}

/** 构造自适应横轴刻度：全景按起止/预测日/今天，缩放后细化至逐日与小时。 */
function buildAdaptiveTicks(
  viewStart: number,
  viewEnd: number,
  monthly: MonthlySeries,
  showRemaining: boolean,
  isZoomed: boolean,
  zh: boolean,
  todayLabel: string,
): AxisTick[] {
  const viewSpan = Math.max(1, viewEnd - viewStart);
  const ratioOf = (ts: number) => (ts - viewStart) / viewSpan;
  const placed: AxisTick[] = [];

  const fits = (ratio: number, minDist: number, edgeMargin = 0.08): boolean =>
    ratio >= edgeMargin && ratio <= 1 - edgeMargin && placed.every((item) => Math.abs(item.ratio - ratio) >= minDist);

  if (!isZoomed && viewSpan > 14 * DAY_MS) {
    placed.push(
      { ts: viewStart, ratio: 0, label: formatLocalDate(viewStart, zh), cls: 'un-ocq-tick is-start' },
      { ts: viewEnd, ratio: 1, label: formatLocalDate(viewEnd, zh), cls: 'un-ocq-tick is-end' },
    );
    if (monthly.projectedHitAt !== null) {
      const r = ratioOf(monthly.projectedHitAt);
      if (fits(r, 0.12, 0.11)) {
        placed.push({
          ts: monthly.projectedHitAt,
          ratio: r,
          label: formatLocalDate(monthly.projectedHitAt, zh),
          cls: `un-ocq-tick is-hit${showRemaining ? ' is-danger' : ''}`,
        });
      }
    }
    const rNow = ratioOf(monthly.now);
    if (fits(rNow, 0.15, 0.12)) {
      placed.push({ ts: monthly.now, ratio: rNow, label: todayLabel, cls: 'un-ocq-tick is-day' });
    }
    const rightAnchor = monthly.projectedHitAt ?? monthly.now;
    const midRight = (rightAnchor + monthly.cycleEnd) / 2;
    if (fits(ratioOf(midRight), 0.17, 0.12)) {
      placed.push({ ts: midRight, ratio: ratioOf(midRight), label: formatLocalDate(midRight, zh), cls: 'un-ocq-tick' });
    }
    const midLeft = (monthly.cycleStart + monthly.now) / 2;
    if (fits(ratioOf(midLeft), 0.17, 0.12)) {
      placed.push({ ts: midLeft, ratio: ratioOf(midLeft), label: formatLocalDate(midLeft, zh), cls: 'un-ocq-tick' });
    }
    return placed;
  }

  if (monthly.projectedHitAt !== null && monthly.projectedHitAt >= viewStart && monthly.projectedHitAt <= viewEnd) {
    const r = ratioOf(monthly.projectedHitAt);
    if (r >= 0.05 && r <= 0.95) {
      const hitLbl = viewSpan <= 4 * DAY_MS ? formatMDHM(monthly.projectedHitAt) : formatLocalDate(monthly.projectedHitAt, zh);
      placed.push({
        ts: monthly.projectedHitAt,
        ratio: r,
        label: hitLbl,
        cls: `un-ocq-tick is-hit${showRemaining ? ' is-danger' : ''}`,
      });
    }
  }

  const candidates: Array<{ ts: number; isMidnight: boolean }> = [];
  if (viewSpan > 4 * DAY_MS) {
    const stepDays = viewSpan > 16 * DAY_MS ? 4 : viewSpan > 8 * DAY_MS ? 2 : 1;
    const cursor = new Date(viewStart);
    cursor.setHours(0, 0, 0, 0);
    if (cursor.getTime() < viewStart) cursor.setDate(cursor.getDate() + 1);
    while (cursor.getTime() <= viewEnd) {
      candidates.push({ ts: cursor.getTime(), isMidnight: true });
      cursor.setDate(cursor.getDate() + stepDays);
    }
  } else {
    const stepHours = viewSpan > 60 * HOUR_MS
      ? 12
      : viewSpan > 36 * HOUR_MS
        ? 6
        : viewSpan > 20 * HOUR_MS
          ? 4
          : viewSpan > 11 * HOUR_MS
            ? 2
            : 1;
    const cursor = new Date(viewStart);
    cursor.setMinutes(0, 0, 0);
    const alignedHour = Math.ceil(cursor.getHours() / stepHours) * stepHours;
    cursor.setHours(alignedHour, 0, 0, 0);
    if (cursor.getTime() < viewStart) cursor.setHours(cursor.getHours() + stepHours);
    while (cursor.getTime() <= viewEnd) {
      candidates.push({ ts: cursor.getTime(), isMidnight: cursor.getHours() === 0 });
      cursor.setHours(cursor.getHours() + stepHours);
    }
  }

  let shownDateOnce = false;
  const minGap = viewSpan <= 4 * DAY_MS ? 0.13 : 0.11;
  for (const item of candidates) {
    const r = ratioOf(item.ts);
    if (!fits(r, minGap, 0.04)) continue;
    let label: string;
    let cls = 'un-ocq-tick';
    if (viewSpan > 4 * DAY_MS) {
      label = formatShortMD(item.ts);
    } else if (item.isMidnight) {
      label = `${formatShortMD(item.ts)} 00:00`;
      cls = 'un-ocq-tick is-day';
      shownDateOnce = true;
    } else if (!shownDateOnce) {
      label = formatMDHM(item.ts);
      shownDateOnce = true;
    } else {
      label = formatHM(item.ts);
    }
    placed.push({ ts: item.ts, ratio: r, label, cls, grid: true });
  }

  if (placed.length < 2) {
    const edgeFmt = viewSpan <= 4 * DAY_MS ? formatMDHM : formatShortMD;
    if (placed.every((p) => p.ratio > 0.16)) {
      placed.push({ ts: viewStart, ratio: 0, label: edgeFmt(viewStart), cls: 'un-ocq-tick is-start' });
    }
    if (placed.every((p) => p.ratio < 0.84)) {
      placed.push({ ts: viewEnd, ratio: 1, label: edgeFmt(viewEnd), cls: 'un-ocq-tick is-end' });
    }
  }

  return placed.sort((a, b) => a.ratio - b.ratio);
}

interface HoverEval {
  kind: 'actual' | 'leadin' | 'forecast' | 'gap';
  used: number;
  rem: number;
  plotYVal: number;
}

function evalSeriesAt(ts: number, monthly: MonthlySeries, showRemaining: boolean): HoverEval | null {
  if (ts < monthly.cycleStart || ts > monthly.cycleEnd) return null;
  if (ts <= monthly.now) {
    const pts = monthly.points;
    let used = monthly.currentUsed;
    let kind: 'actual' | 'leadin' = 'actual';
    if (pts.length > 0) {
      if (ts < pts[0]!.ts) {
        const span = Math.max(1, pts[0]!.ts - monthly.cycleStart);
        const ratio = Math.max(0, Math.min(1, (ts - monthly.cycleStart) / span));
        used = pts[0]!.used * ratio;
        if (pts[0]!.ts - monthly.cycleStart > LEADIN_GAP_MS) kind = 'leadin';
      } else if (ts === pts[0]!.ts) {
        used = pts[0]!.used;
      } else {
        let found = false;
        for (let i = 1; i < pts.length; i += 1) {
          const a = pts[i - 1]!;
          const b = pts[i]!;
          if (ts <= b.ts) {
            const ratio = Math.max(0, Math.min(1, (ts - a.ts) / Math.max(1, b.ts - a.ts)));
            used = a.used + (b.used - a.used) * ratio;
            found = true;
            break;
          }
        }
        if (!found) used = pts[pts.length - 1]!.used;
      }
    }
    const cleanUsed = clampPercent(used);
    const cleanRem = clampPercent(100 - cleanUsed);
    return { kind, used: cleanUsed, rem: cleanRem, plotYVal: showRemaining ? cleanRem : cleanUsed };
  }

  if (showRemaining && (monthly.currentUsed >= 100 || (monthly.projectedHitAt !== null && ts > monthly.projectedHitAt))) {
    return { kind: 'gap', used: 100, rem: 0, plotYVal: 0 };
  }
  if (monthly.projectedEndUsed === null) return null;
  const fcSpan = Math.max(1, monthly.cycleEnd - monthly.now);
  const ratio = Math.max(0, Math.min(1, (ts - monthly.now) / fcSpan));
  const used = Math.round((monthly.currentUsed + (monthly.projectedEndUsed - monthly.currentUsed) * ratio) * 10) / 10;
  const rem = Math.max(0, Math.round((100 - used) * 10) / 10);
  return { kind: 'forecast', used, rem, plotYVal: showRemaining ? rem : used };
}

interface Viewport {
  cycleStart: number;
  cycleEnd: number;
  start: number;
  end: number;
}

/** 去边框编辑感月度趋势标尺画布控制器：滚轮缩放、左键平移、双击还原与悬停读数。 */
class LedgerTrendView {
  readonly el: HTMLDivElement;
  private readonly titleText: HTMLSpanElement;
  private readonly cycleEl: HTMLSpanElement;
  private readonly paceEl: HTMLSpanElement;
  private readonly zoomBtn: HTMLButtonElement;
  private readonly zoomText: HTMLSpanElement;
  private readonly chartWrap: HTMLDivElement;
  private readonly svg: SVGSVGElement;
  private readonly hoverTip: HTMLDivElement;
  private readonly rulerInner: HTMLDivElement;
  private readonly avgEl: HTMLDivElement;
  private readonly legendEl: HTMLDivElement;

  private monthly: MonthlySeries | null = null;
  private mode: DisplayMode = 'used';
  private cardIndex = 0;
  private viewport: Viewport | null = null;
  private hoverTs: number | null = null;
  private dragging = false;
  private dragPointerId = -1;
  private dragStartX = 0;
  private dragOriginStart = 0;
  private dragOriginEnd = 0;

  constructor(
    private readonly doc: Document,
    private readonly h: WebUiPanelContext['ui']['h'],
    signal: AbortSignal,
    private readonly tr: (key: string, vars?: Readonly<Record<string, string | number>>) => string,
    private readonly zh: boolean,
  ) {
    this.el = h('div', 'un-ocq-trend');
    this.el.hidden = true;

    const head = h('div', 'un-ocq-trend-head');
    const left = h('div', 'un-ocq-trend-left');
    const titleWrap = h('span', 'un-ocq-trend-title');
    this.titleText = h('span');
    titleWrap.append(svgIcon(doc, 'chart-line-up', 15), this.titleText);
    this.cycleEl = h('span', 'un-ocq-trend-cycle');
    this.paceEl = h('span', 'un-ocq-trend-pace');
    left.append(titleWrap, this.cycleEl, this.paceEl);

    this.zoomBtn = h('button', 'un-ocq-zoom-pill');
    this.zoomBtn.type = 'button';
    this.zoomBtn.hidden = true;
    this.zoomText = h('span');
    this.zoomBtn.append(svgIcon(doc, 'arrow-counter-clockwise', 12), this.zoomText);
    this.zoomBtn.addEventListener('click', () => this.resetZoom(), { signal });
    head.append(left, this.zoomBtn);

    this.chartWrap = h('div', 'un-ocq-chart-wrap');
    this.svg = svgEl(doc, 'svg', {
      class: 'un-ocq-chart-svg',
      viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
      role: 'img',
    });
    this.hoverTip = h('div', 'un-ocq-hover-tip');
    this.hoverTip.hidden = true;
    this.chartWrap.append(this.svg, this.hoverTip);

    const ruler = h('div', 'un-ocq-ruler');
    this.rulerInner = h('div', 'un-ocq-ruler-inner');
    this.rulerInner.style.left = `${((PAD_L / VIEW_W) * 100).toFixed(2)}%`;
    this.rulerInner.style.right = `${((PAD_R / VIEW_W) * 100).toFixed(2)}%`;
    ruler.append(this.rulerInner);

    const foot = h('div', 'un-ocq-trend-foot');
    this.avgEl = h('div', 'un-ocq-avg');
    this.legendEl = h('div', 'un-ocq-legend');
    foot.append(this.avgEl, this.legendEl);

    this.el.append(head, this.chartWrap, ruler, foot);
    this.bindInteractions(signal);
  }

  private isZoomed(): boolean {
    if (!this.viewport) return false;
    const full = this.viewport.cycleEnd - this.viewport.cycleStart;
    return this.viewport.end - this.viewport.start < full * 0.995;
  }

  private resetZoom(): void {
    if (!this.monthly) return;
    this.viewport = {
      cycleStart: this.monthly.cycleStart,
      cycleEnd: this.monthly.cycleEnd,
      start: this.monthly.cycleStart,
      end: this.monthly.cycleEnd,
    };
    this.hoverTs = null;
    this.render();
  }

  private pointerToRatio(clientX: number): number | null {
    const rect = this.chartWrap.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * VIEW_W;
    if (svgX < PAD_L - 6 || svgX > PAD_L + PLOT_W + 6) return null;
    return Math.max(0, Math.min(1, (svgX - PAD_L) / PLOT_W));
  }

  private bindInteractions(signal: AbortSignal): void {
    this.chartWrap.addEventListener('wheel', (ev) => {
      if (!this.monthly || !this.viewport) return;
      if (ev.deltaY > 0 && !this.isZoomed()) return;
      ev.preventDefault();

      const ratio = this.pointerToRatio(ev.clientX) ?? 0.5;
      const fullSpan = Math.max(1, this.viewport.cycleEnd - this.viewport.cycleStart);
      const curSpan = Math.max(1, this.viewport.end - this.viewport.start);
      const anchorTs = this.viewport.start + ratio * curSpan;
      const factor = ev.deltaY < 0 ? 0.78 : 1 / 0.78;
      const minSpan = Math.min(fullSpan, MIN_VIEW_SPAN_MS);
      const nextSpan = Math.max(minSpan, Math.min(fullSpan, curSpan * factor));

      if (nextSpan >= fullSpan * 0.995) {
        this.viewport.start = this.viewport.cycleStart;
        this.viewport.end = this.viewport.cycleEnd;
      } else {
        let nextStart = anchorTs - ratio * nextSpan;
        let nextEnd = nextStart + nextSpan;
        if (nextStart < this.viewport.cycleStart) {
          nextStart = this.viewport.cycleStart;
          nextEnd = nextStart + nextSpan;
        }
        if (nextEnd > this.viewport.cycleEnd) {
          nextEnd = this.viewport.cycleEnd;
          nextStart = nextEnd - nextSpan;
        }
        this.viewport.start = nextStart;
        this.viewport.end = nextEnd;
      }
      this.hoverTs = this.viewport.start + ratio * (this.viewport.end - this.viewport.start);
      this.render();
    }, { passive: false, signal });

    this.chartWrap.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0 || !this.viewport || !this.isZoomed()) return;
      ev.preventDefault();
      this.dragging = false;
      this.dragPointerId = ev.pointerId;
      this.dragStartX = ev.clientX;
      this.dragOriginStart = this.viewport.start;
      this.dragOriginEnd = this.viewport.end;
    }, { signal });

    this.chartWrap.addEventListener('pointermove', (ev) => {
      if (!this.monthly || !this.viewport) return;
      if (this.dragPointerId !== -1 && ev.pointerId === this.dragPointerId) {
        if (!this.dragging) {
          if (Math.abs(ev.clientX - this.dragStartX) < 2) return;
          this.dragging = true;
          this.hoverTs = null;
          this.chartWrap.classList.add('is-grabbing');
          try { this.chartWrap.setPointerCapture(ev.pointerId); } catch { /* 环境不支持时忽略 */ }
        }
        const rect = this.chartWrap.getBoundingClientRect();
        const plotPx = rect.width * (PLOT_W / VIEW_W);
        if (plotPx <= 0) return;
        const span = this.dragOriginEnd - this.dragOriginStart;
        const dt = -((ev.clientX - this.dragStartX) / plotPx) * span;
        let nextStart = this.dragOriginStart + dt;
        let nextEnd = this.dragOriginEnd + dt;
        if (nextStart < this.viewport.cycleStart) {
          nextStart = this.viewport.cycleStart;
          nextEnd = nextStart + span;
        }
        if (nextEnd > this.viewport.cycleEnd) {
          nextEnd = this.viewport.cycleEnd;
          nextStart = nextEnd - span;
        }
        this.viewport.start = nextStart;
        this.viewport.end = nextEnd;
        this.render();
        return;
      }
      const ratio = this.pointerToRatio(ev.clientX);
      if (ratio === null) {
        if (this.hoverTs !== null) {
          this.hoverTs = null;
          this.render();
        }
        return;
      }
      this.hoverTs = this.viewport.start + ratio * (this.viewport.end - this.viewport.start);
      this.render();
    }, { signal });

    const endDrag = (ev: PointerEvent) => {
      if (this.dragPointerId === -1 || ev.pointerId !== this.dragPointerId) return;
      const wasDragging = this.dragging;
      this.dragging = false;
      this.dragPointerId = -1;
      if (wasDragging) {
        this.chartWrap.classList.remove('is-grabbing');
        try { this.chartWrap.releasePointerCapture(ev.pointerId); } catch { /* 忽略 */ }
      }
    };
    const win = this.doc.defaultView ?? window;
    win.addEventListener('pointerup', endDrag, { signal });
    win.addEventListener('pointercancel', endDrag, { signal });

    this.chartWrap.addEventListener('pointerleave', () => {
      if (this.dragging) return;
      if (this.hoverTs !== null) {
        this.hoverTs = null;
        this.render();
      }
    }, { signal });

    this.chartWrap.addEventListener('dblclick', () => {
      if (this.isZoomed()) this.resetZoom();
    }, { signal });
  }

  update(monthly: MonthlySeries | null, mode: DisplayMode, cardIndex: number): void {
    this.monthly = monthly;
    this.mode = mode;
    this.cardIndex = cardIndex;
    if (!monthly) {
      this.el.hidden = true;
      this.viewport = null;
      return;
    }
    this.el.hidden = false;
    if (!this.viewport || this.viewport.cycleStart !== monthly.cycleStart || this.viewport.cycleEnd !== monthly.cycleEnd) {
      this.viewport = {
        cycleStart: monthly.cycleStart,
        cycleEnd: monthly.cycleEnd,
        start: monthly.cycleStart,
        end: monthly.cycleEnd,
      };
    }
    this.render();
  }

  private render(): void {
    const monthly = this.monthly;
    const viewport = this.viewport;
    if (!monthly || !viewport) return;

    const doc = this.doc;
    const h = this.h;
    const tr = this.tr;
    const zh = this.zh;
    const showRemaining = this.mode === 'remaining';
    const zoomed = this.isZoomed();
    const viewStart = viewport.start;
    const viewEnd = viewport.end;
    const viewSpan = Math.max(1, viewEnd - viewStart);

    const currentUsed = clampPercent(monthly.currentUsed);
    const currentRem = clampPercent(100 - currentUsed);
    const startStr = formatLocalDate(monthly.cycleStart, zh);
    const endStr = formatLocalDate(monthly.cycleEnd, zh);

    this.titleText.textContent = showRemaining
      ? tr('panel.trend.titleRemaining', { pct: formatPercent(currentRem) })
      : tr('panel.trend.titleUsed', { pct: formatPercent(currentUsed) });
    this.cycleEl.textContent = tr('panel.trend.cycle', { start: startStr, end: endStr });

    let paceText = '';
    let paceCls = 'un-ocq-trend-pace';
    if (currentUsed >= 100) {
      paceText = tr('panel.trend.paceDepleted');
      paceCls += ' is-danger';
    } else if (monthly.projectedHitAt !== null) {
      const date = formatLocalDate(monthly.projectedHitAt, zh);
      paceText = showRemaining
        ? tr('panel.trend.paceHitRemaining', { date })
        : tr('panel.trend.paceHitUsed', { date });
      if (showRemaining) paceCls += ' is-danger';
    } else if (monthly.dailyRate > 0 && monthly.projectedEndUsed !== null) {
      const endRem = Math.max(0, Math.round((100 - monthly.projectedEndUsed) * 10) / 10);
      paceText = showRemaining
        ? tr('panel.trend.paceEndRemaining', { pct: formatPercent(endRem) })
        : tr('panel.trend.paceEndUsed', { pct: formatPercent(monthly.projectedEndUsed) });
      paceCls += ' is-ok';
    } else {
      paceText = tr('panel.trend.paceCalm');
      paceCls += ' is-ok';
    }
    this.paceEl.className = paceCls;
    this.paceEl.textContent = paceText;

    this.chartWrap.classList.toggle('is-zoomed', zoomed);
    if (zoomed) {
      const rangeFmt = viewSpan <= 4 * DAY_MS ? formatMDHM : formatShortMD;
      this.zoomText.textContent = tr('panel.trend.zoomReset', { start: rangeFmt(viewStart), end: rangeFmt(viewEnd) });
      this.zoomBtn.hidden = false;
    } else {
      this.zoomBtn.hidden = true;
    }

    const ticks = buildAdaptiveTicks(viewStart, viewEnd, monthly, showRemaining, zoomed, zh, tr('panel.trend.today'));
    const xOf = (ts: number): number => PAD_L + ((ts - viewStart) / viewSpan) * PLOT_W;
    const inPlotX = (x: number): boolean => x >= PAD_L - 2 && x <= PAD_L + PLOT_W + 2;

    const endUsedVal = monthly.projectedEndUsed ?? currentUsed;
    let yMax = 100;
    let yTicks: number[] = [0, 50, 100];
    if (!showRemaining && endUsedVal > 100) {
      if (endUsedVal <= 170) {
        yMax = 200;
        yTicks = [0, 100, 200];
      } else if (endUsedVal <= 270) {
        yMax = 300;
        yTicks = [0, 100, 200, 300];
      } else {
        yMax = Math.ceil((endUsedVal + 30) / 100) * 100;
        yTicks = [0, 100, Math.round(yMax / 2), yMax];
      }
    }
    const yOf = (val: number): number => PAD_T + (1 - Math.max(0, Math.min(yMax, val)) / yMax) * PLOT_H;

    const svg = this.svg;
    svg.replaceChildren();
    svg.setAttribute('aria-label', showRemaining ? tr('panel.trend.ariaRemaining') : tr('panel.trend.ariaUsed'));

    const uid = `un-ocq-c${this.cardIndex}-${showRemaining ? 'r' : 'u'}`;
    const defs = svgEl(doc, 'defs');
    const clipPath = svgEl(doc, 'clipPath', { id: `${uid}-clip` });
    clipPath.append(svgEl(doc, 'rect', { x: PAD_L, y: PAD_T - 8, width: PLOT_W, height: PLOT_H + 16 }));
    defs.append(clipPath);

    const actualGrad = svgEl(doc, 'linearGradient', { id: `${uid}-act`, x1: '0', y1: '0', x2: '0', y2: '1' });
    actualGrad.append(
      svgEl(doc, 'stop', { offset: '0%', 'stop-color': 'var(--accent)', 'stop-opacity': '0.18' }),
      svgEl(doc, 'stop', { offset: '100%', 'stop-color': 'var(--accent)', 'stop-opacity': '0.01' }),
    );
    defs.append(actualGrad);

    const forecastColor = showRemaining && monthly.projectedHitAt !== null ? 'var(--danger)' : 'var(--warn)';
    const forecastGrad = svgEl(doc, 'linearGradient', { id: `${uid}-fc`, x1: '0', y1: '0', x2: '0', y2: '1' });
    forecastGrad.append(
      svgEl(doc, 'stop', { offset: '0%', 'stop-color': forecastColor, 'stop-opacity': '0.14' }),
      svgEl(doc, 'stop', { offset: '100%', 'stop-color': forecastColor, 'stop-opacity': '0.01' }),
    );
    defs.append(forecastGrad);
    svg.append(defs);

    const yZero = yOf(0);
    for (const tick of yTicks) {
      const y = yOf(tick);
      const isRefLimit = showRemaining ? tick === 0 : tick === 100;
      svg.append(svgEl(doc, 'line', {
        x1: PAD_L,
        y1: y,
        x2: PAD_L + PLOT_W,
        y2: y,
        class: isRefLimit
          ? `un-ocq-limit-line${showRemaining && (monthly.projectedHitAt !== null || currentUsed >= 100) ? ' is-zero-hit' : ''}`
          : 'un-ocq-grid-dot',
      }));
      svg.append(svgEl(doc, 'text', {
        x: PAD_L - 8,
        y: y + 3.5,
        'text-anchor': 'end',
        class: 'un-ocq-ylabel',
      }, `${tick}%`));
    }

    if (zoomed) {
      for (const tick of ticks) {
        if (!tick.grid) continue;
        const x = PAD_L + tick.ratio * PLOT_W;
        svg.append(svgEl(doc, 'line', { x1: x, y1: PAD_T, x2: x, y2: yZero, class: 'un-ocq-vgrid' }));
      }
    }

    const plotG = svgEl(doc, 'g', { 'clip-path': `url(#${uid}-clip)` });
    const startVal = showRemaining ? 100 : 0;
    const xNow = xOf(monthly.now);
    if (inPlotX(xNow)) {
      plotG.append(svgEl(doc, 'line', { x1: xNow, y1: PAD_T, x2: xNow, y2: yZero, class: 'un-ocq-vguide' }));
    }

    const xStart = xOf(monthly.cycleStart);
    const yStart = yOf(startVal);
    const xEnd = xOf(monthly.cycleEnd);
    const xHit = monthly.projectedHitAt !== null ? xOf(monthly.projectedHitAt) : null;
    const usedMergedAtEnd = !showRemaining
      && monthly.projectedEndUsed !== null
      && xHit !== null
      && monthly.projectedHitAt !== null
      && inPlotX(xHit)
      && inPlotX(xEnd)
      && Math.abs(xEnd - xHit) < 22
      && Math.abs(yOf(endUsedVal) - yOf(100)) < 16;

    if (xHit !== null && inPlotX(xHit)) {
      const guideX = usedMergedAtEnd ? xEnd : xHit;
      plotG.append(svgEl(doc, 'line', { x1: guideX, y1: PAD_T, x2: guideX, y2: yZero, class: 'un-ocq-vguide is-hit' }));
    }

    const valOf = (used: number) => (showRemaining ? clampPercent(100 - used) : clampPercent(used));
    const pts = monthly.points.map((p) => ({ ts: p.ts, x: xOf(p.ts), y: yOf(valOf(p.used)), used: p.used }));

    if (pts.length > 0 && pts[0]!.ts - monthly.cycleStart > LEADIN_GAP_MS) {
      plotG.append(svgEl(doc, 'line', {
        x1: xStart, y1: yStart, x2: pts[0]!.x, y2: pts[0]!.y, class: 'un-ocq-leadin',
      }));
    }

    if (pts.length >= 2) {
      const polyPts = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const areaD = `M ${pts[0]!.x.toFixed(1)} ${yZero.toFixed(1)} `
        + pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
        + ` L ${pts[pts.length - 1]!.x.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, 'path', { d: areaD, fill: `url(#${uid}-act)` }));
      plotG.append(svgEl(doc, 'polyline', { points: polyPts, class: 'un-ocq-actual' }));
    } else if (pts.length === 1) {
      const areaD = `M ${xStart.toFixed(1)} ${yZero.toFixed(1)} L ${xStart.toFixed(1)} ${yStart.toFixed(1)} L ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)} L ${pts[0]!.x.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, 'path', { d: areaD, fill: `url(#${uid}-act)`, opacity: '0.55' }));
    }

    const yNow = yOf(valOf(currentUsed));
    const dotG = svgEl(doc, 'g');
    const labelG = svgEl(doc, 'g');

    if (showRemaining) {
      if (currentUsed >= 100) {
        const gapStart = Math.max(PAD_L, xNow);
        const gapEnd = Math.min(PAD_L + PLOT_W, xEnd);
        const gapW = Math.max(0, gapEnd - gapStart);
        if (gapW > 2) {
          plotG.append(svgEl(doc, 'rect', { x: gapStart, y: yZero - 5, width: gapW, height: 5, class: 'un-ocq-gap-band' }));
          if (gapW >= 120) {
            const days = Math.max(1, Math.ceil((monthly.cycleEnd - monthly.now) / DAY_MS));
            labelG.append(svgEl(doc, 'text', {
              x: gapStart + gapW / 2, y: yZero - 11, 'text-anchor': 'middle', class: 'un-ocq-gap-label',
            }, tr('panel.trend.gapLabel', { days, end: endStr })));
          }
        }
        if (inPlotX(xNow)) {
          const labelX = Math.max(PAD_L + 30, Math.min(PAD_L + PLOT_W - 30, xNow));
          labelG.append(svgEl(doc, 'text', {
            x: labelX, y: yZero - 14, 'text-anchor': 'middle', class: 'un-ocq-callout is-danger',
          }, tr('panel.trend.depletedZero')));
        }
      } else if (xHit !== null && monthly.projectedHitAt !== null) {
        const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xHit.toFixed(1)} ${yZero.toFixed(1)} Z`;
        plotG.append(svgEl(doc, 'path', { d: fcArea, fill: `url(#${uid}-fc)` }));
        plotG.append(svgEl(doc, 'line', {
          x1: xNow, y1: yNow, x2: xHit, y2: yZero, class: 'un-ocq-forecast is-danger',
        }));

        const gapStart = Math.max(PAD_L, xHit);
        const gapEnd = Math.min(PAD_L + PLOT_W, xEnd);
        const gapW = Math.max(0, gapEnd - gapStart);
        if (gapW > 2) {
          plotG.append(svgEl(doc, 'rect', { x: gapStart, y: yZero - 5, width: gapW, height: 5, class: 'un-ocq-gap-band' }));
          if (gapW >= 120) {
            const days = Math.max(1, Math.round((monthly.cycleEnd - monthly.projectedHitAt) / DAY_MS));
            labelG.append(svgEl(doc, 'text', {
              x: gapStart + gapW / 2, y: yZero - 11, 'text-anchor': 'middle', class: 'un-ocq-gap-label',
            }, tr('panel.trend.gapLabel', { days, end: endStr })));
          }
        }

        if (inPlotX(xHit)) {
          dotG.append(svgEl(doc, 'circle', { cx: xHit, cy: yZero, r: 4, class: 'un-ocq-dot-hit is-danger' }));
          const hasRightRoom = PAD_L + PLOT_W - xHit >= 106;
          const calloutX = hasRightRoom ? xHit + 8 : Math.max(PAD_L + 56, xHit - 8);
          const calloutY = Math.max(PAD_T + 12, Math.min(yZero - 34, yNow - 10));
          labelG.append(svgEl(doc, 'text', {
            x: calloutX, y: calloutY, 'text-anchor': hasRightRoom ? 'start' : 'end', class: 'un-ocq-callout is-danger',
          }, tr('panel.trend.calloutHitRemaining', { date: formatLocalDate(monthly.projectedHitAt, zh) })));
        }
      } else if (monthly.projectedEndUsed !== null) {
        const remEnd = Math.max(0, Math.round((100 - monthly.projectedEndUsed) * 10) / 10);
        const yEnd = yOf(remEnd);
        const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)} L ${xEnd.toFixed(1)} ${yZero.toFixed(1)} Z`;
        plotG.append(svgEl(doc, 'path', { d: fcArea, fill: `url(#${uid}-fc)` }));
        plotG.append(svgEl(doc, 'line', { x1: xNow, y1: yNow, x2: xEnd, y2: yEnd, class: 'un-ocq-forecast' }));
        if (inPlotX(xEnd)) {
          dotG.append(svgEl(doc, 'circle', { cx: xEnd, cy: yEnd, r: 3.5, class: 'un-ocq-dot-end' }));
          labelG.append(svgEl(doc, 'text', {
            x: xEnd, y: Math.max(PAD_T + 10, yEnd - 14), 'text-anchor': 'end', class: 'un-ocq-callout',
          }, tr('panel.trend.calloutEndRemaining', { pct: formatPercent(remEnd) })));
        }
      }
    } else if (monthly.projectedEndUsed !== null) {
      const yEnd = yOf(endUsedVal);
      const fcArea = `M ${xNow.toFixed(1)} ${yZero.toFixed(1)} L ${xNow.toFixed(1)} ${yNow.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)} L ${xEnd.toFixed(1)} ${yZero.toFixed(1)} Z`;
      plotG.append(svgEl(doc, 'path', { d: fcArea, fill: `url(#${uid}-fc)` }));
      plotG.append(svgEl(doc, 'line', { x1: xNow, y1: yNow, x2: xEnd, y2: yEnd, class: 'un-ocq-forecast' }));

      const hitVisible = xHit !== null && monthly.projectedHitAt !== null && inPlotX(xHit);
      const endVisible = inPlotX(xEnd);
      const yLimit = yOf(100);
      // 触顶日紧邻周期末（如预计 101%）时，合并为单点单标签，避免双圆点与双文字重影
      const mergedAtEnd = usedMergedAtEnd;

      if (mergedAtEnd) {
        dotG.append(svgEl(doc, 'circle', { cx: xEnd, cy: yEnd, r: 4, class: 'un-ocq-dot-hit' }));
        const hitText = tr('panel.trend.calloutHitUsed', { date: formatLocalDate(monthly.projectedHitAt!, zh) });
        labelG.append(svgEl(doc, 'text', {
          x: xEnd,
          y: Math.max(PAD_T + 12, yEnd - 11),
          'text-anchor': 'end',
          class: 'un-ocq-callout',
        }, `${hitText} · ${formatPercent(endUsedVal)}%`));
      } else {
        const endLabelY = Math.max(PAD_T + 12, yEnd - 10);
        const endLabelLeft = xEnd - 78;

        if (hitVisible) {
          dotG.append(svgEl(doc, 'circle', { cx: xHit!, cy: yLimit, r: 4, class: 'un-ocq-dot-hit' }));
          const hitLabelX = Math.max(PAD_L + 48, Math.min(PAD_L + PLOT_W - 56, xHit!));
          let hitLabelY = yLimit - 10;
          let hitAnchor: 'middle' | 'end' = 'middle';
          let finalHitX = hitLabelX;

          // 与右侧期末标签在水平和垂直方向同时接近时，将触顶标注翻到 100% 参考线下方避让
          const nearEndHoriz = endVisible && hitLabelX + 56 > endLabelLeft;
          const nearEndVert = endVisible && Math.abs(hitLabelY - endLabelY) < 18;
          if (nearEndHoriz && nearEndVert) {
            hitLabelY = Math.min(yZero - 6, yLimit + 18);
            if (PAD_L + PLOT_W - xHit! < 58) {
              hitAnchor = 'end';
              finalHitX = Math.max(PAD_L + 96, xHit! - 4);
            }
          }

          labelG.append(svgEl(doc, 'text', {
            x: finalHitX,
            y: hitLabelY,
            'text-anchor': hitAnchor,
            class: 'un-ocq-callout',
          }, tr('panel.trend.calloutHitUsed', { date: formatLocalDate(monthly.projectedHitAt!, zh) })));
        }

        if (endVisible) {
          dotG.append(svgEl(doc, 'circle', { cx: xEnd, cy: yEnd, r: 3.5, class: 'un-ocq-dot-end' }));
          labelG.append(svgEl(doc, 'text', {
            x: xEnd,
            y: endLabelY,
            'text-anchor': 'end',
            class: 'un-ocq-callout',
          }, tr('panel.trend.calloutEndUsed', { pct: formatPercent(endUsedVal) })));
        }
      }
    }

    if (inPlotX(xNow)) {
      dotG.append(svgEl(doc, 'circle', { cx: xNow, cy: yNow, r: 4, class: 'un-ocq-dot-actual' }));
    }

    if (this.hoverTs !== null && !this.dragging) {
      const hx = xOf(this.hoverTs);
      const info = evalSeriesAt(this.hoverTs, monthly, showRemaining);
      if (info && inPlotX(hx)) {
        const hy = yOf(info.plotYVal);
        const isEstimated = info.kind !== 'actual';
        plotG.append(svgEl(doc, 'line', { x1: hx, y1: PAD_T, x2: hx, y2: yZero, class: 'un-ocq-hover-line' }));
        dotG.append(svgEl(doc, 'circle', {
          cx: hx,
          cy: hy,
          r: isEstimated ? 4.5 : 3.8,
          class: `un-ocq-hover-dot is-${info.kind}${isEstimated ? ' is-dashed' : ''}`,
        }));

        const ts = formatMDHM(this.hoverTs);
        const used = formatPercent(info.used);
        const rem = formatPercent(info.rem);
        if (info.kind === 'gap') {
          this.hoverTip.textContent = tr('panel.trend.hoverGap', { ts });
        } else if (isEstimated) {
          this.hoverTip.textContent = showRemaining
            ? tr('panel.trend.hoverEstRemaining', { ts, rem, used })
            : tr('panel.trend.hoverEstUsed', { ts, used, rem });
        } else {
          this.hoverTip.textContent = showRemaining
            ? tr('panel.trend.hoverActualRemaining', { ts, rem, used })
            : tr('panel.trend.hoverActualUsed', { ts, used, rem });
        }
        this.hoverTip.className = isEstimated ? `un-ocq-hover-tip is-estimate is-${info.kind}` : 'un-ocq-hover-tip';
        this.hoverTip.hidden = false;
        const pctX = (hx / VIEW_W) * 100;
        if (pctX > 56) {
          this.hoverTip.style.left = 'auto';
          this.hoverTip.style.right = `${Math.max(1, 100 - pctX + 1.5).toFixed(2)}%`;
        } else {
          this.hoverTip.style.right = 'auto';
          this.hoverTip.style.left = `${Math.max(1, pctX + 1.5).toFixed(2)}%`;
        }
      } else {
        this.hoverTip.hidden = true;
      }
    } else {
      this.hoverTip.hidden = true;
    }

    svg.append(plotG, dotG, labelG);

    this.rulerInner.replaceChildren();
    for (const tick of ticks) {
      const el = h('span', tick.cls, tick.label);
      el.style.left = `${(tick.ratio * 100).toFixed(2)}%`;
      this.rulerInner.append(el);
    }

    this.avgEl.replaceChildren(
      h('span', 'un-ocq-avg-val', tr('panel.trend.dailyAvg', { rate: formatPercent(monthly.dailyRate) })),
      h('span', '', monthly.sampleCount >= 2 ? tr('panel.trend.samples', { count: monthly.sampleCount }) : tr('panel.trend.estimated')),
      h('span', '', `· ${zoomed ? tr('panel.trend.zoomHintZoomed') : tr('panel.trend.zoomHintDefault')}`),
    );

    this.legendEl.replaceChildren();
    const addLegend = (cls: string, label: string) => {
      const item = h('span', 'un-ocq-legend-item');
      item.append(h('span', `un-ocq-swatch${cls ? ` ${cls}` : ''}`), h('span', '', label));
      this.legendEl.append(item);
    };
    addLegend('', tr('panel.trend.legendActual'));
    addLegend('is-forecast', tr('panel.trend.legendForecast'));
    addLegend('is-limit', showRemaining ? tr('panel.trend.legendLimitRemaining') : tr('panel.trend.legendLimitUsed'));
  }
}

interface GaugeRefs {
  window: Window;
  el: HTMLDivElement;
  horizonPill: HTMLSpanElement;
  alertTag: HTMLSpanElement;
  dialSvg: SVGSVGElement;
  arcFill: SVGPathElement;
  arcMark: SVGLineElement;
  arcMarkTitle: SVGTitleElement;
  valNum: HTMLSpanElement;
  sub: HTMLSpanElement;
  foot: HTMLDivElement;
  resetText: HTMLSpanElement;
  resetsAt: string;
  status: 'ok' | 'rate-limited';
}

interface TicketRefs {
  el: HTMLElement;
  statusPill: HTMLSpanElement;
  statusText: HTMLSpanElement;
  timeEl: HTMLSpanElement;
  staleBanner: HTMLDivElement | null;
  staleText: HTMLSpanElement | null;
  errorText: HTMLSpanElement | null;
  gauges: GaugeRefs[];
  trend: LedgerTrendView | null;
}

function structureSignature(sources: readonly SourceSnapshot[]): string {
  return sources.map((source) => [
    source.name,
    source.labels.join(','),
    source.keyHint ?? '',
    source.windows ? 'ok' : source.error ? 'err' : 'wait',
  ].join('|')).join('||');
}

function keysSignature(keys: readonly ManagedKeyInfo[]): string {
  return keys.map((k) => `${k.secret}|${k.label}|${k.keyHint ?? ''}|${k.envDefault ? '1' : '0'}`).join('||');
}

export const quotaPanel = {
  mount(ctx: WebUiPanelContext): void {
    const doc = ctx.root.ownerDocument;
    const { ui } = ctx;
    const zh = isZhLanguage(ctx.language);
    const baseDict: LocaleMap = zh ? zhLocale : enLocale;
    let dict: LocaleMap = { ...baseDict };
    const tr = (key: string, vars?: Readonly<Record<string, string | number>>): string => fmt(dict[key] ?? baseDict[key] ?? key, vars);

    let snapshot: QuotaSnapshot | null = null;
    let displayMode: DisplayMode = ctx.memo.get<string>('displayMode', 'used') === 'remaining' ? 'remaining' : 'used';
    let loadSeq = 0;
    let keySaving = false;
    let modeEpoch = 0;
    let renderedSig = '';
    let renderedKeysSig = '';
    let renderedTickets: TicketRefs[] = [];
    let keysTrayOpen = false;
    let editingSecret: string | null = null;

    const root = ui.h('div', 'un-ocq-root');
    ctx.root.append(root);
    syncHostAccentContrast(doc, root);

    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(() => syncHostAccentContrast(doc, root));
      observer.observe(doc.documentElement, {
        attributes: true,
        attributeFilter: ['data-color-mode', 'data-theme-scheme', 'style'],
      });
      ctx.own({ dispose: () => observer.disconnect() });
    }

    // 顶部精简控制栏
    const bar = ui.h('div', 'un-ocq-bar');
    const barLeft = ui.h('div', 'un-ocq-bar-left');
    const heading = ui.h('h3', 'un-ocq-heading', tr('panel.headTitle'));
    const headPill = ui.h('span', 'un-ocq-pill');
    headPill.dataset.tone = 'lavender';
    headPill.hidden = true;
    barLeft.append(heading, headPill);

    const controls = ui.h('div', 'un-ocq-controls');
    const makeModeSwitch = () => ui.segmented(
      [
        { value: 'remaining', label: tr('panel.mode.remaining') },
        { value: 'used', label: tr('panel.mode.used') },
      ],
      {
        value: displayMode,
        size: 'sm',
        onSelect: (value) => void switchDisplayMode(value === 'remaining' ? 'remaining' : 'used'),
      },
    );
    let modeSwitch = makeModeSwitch();

    const keysBtn = ui.h('button', 'un-ocq-btn');
    keysBtn.type = 'button';
    const keysBtnLbl = ui.h('span', '', tr('panel.btn.keys'));
    keysBtn.append(svgIcon(doc, 'key', 14), keysBtnLbl);
    keysBtn.addEventListener('click', () => {
      keysTrayOpen = !keysTrayOpen;
      if (!keysTrayOpen) editingSecret = null;
      syncTrayVisibility();
    }, { signal: ctx.signal });

    const refreshBtn = ui.h('button', 'un-ocq-icon-btn');
    refreshBtn.type = 'button';
    refreshBtn.title = tr('panel.btn.refreshTitle');
    refreshBtn.setAttribute('aria-label', tr('panel.btn.refreshTitle'));
    refreshBtn.append(svgIcon(doc, 'arrows-clockwise', 15));
    refreshBtn.addEventListener('click', () => void load('read'), { signal: ctx.signal });

    controls.append(modeSwitch.el, keysBtn, refreshBtn);
    bar.append(barLeft, controls);

    // 可折叠密钥管理票据托盘（有 Key 时按需展开）
    const keysTray = ui.h('section', 'un-ocq-ticket is-tray');
    keysTray.hidden = true;

    const trayHead = ui.h('div', 'un-ocq-tray-head');
    const trayHeadText = ui.h('div');
    const trayTitle = ui.h('h4', 'un-ocq-tray-title', tr('panel.keys.title'));
    const trayDesc = ui.h('p', 'un-ocq-tray-desc', tr('panel.keys.desc'));
    trayHeadText.append(trayTitle, trayDesc);

    const trayCloseBtn = ui.h('button', 'un-ocq-mini-icon');
    trayCloseBtn.type = 'button';
    trayCloseBtn.title = tr('panel.btn.collapse');
    trayCloseBtn.setAttribute('aria-label', tr('panel.btn.collapse'));
    trayCloseBtn.append(svgIcon(doc, 'x', 14));
    trayCloseBtn.addEventListener('click', () => {
      keysTrayOpen = false;
      editingSecret = null;
      syncTrayVisibility();
    }, { signal: ctx.signal });
    trayHead.append(trayHeadText, trayCloseBtn);

    const keyListBox = ui.h('div', 'un-ocq-key-list');
    keyListBox.hidden = true;

    const keyMsg = ui.msgline();

    function buildAddForm(onSuccessCloseTray: boolean): HTMLFormElement {
      const form = ui.h('form', 'un-ocq-key-form');
      const labelIn = ui.h('input', 'un-ocq-input un-ocq-input-name');
      labelIn.type = 'text';
      labelIn.maxLength = 40;
      labelIn.placeholder = tr('panel.keys.labelPlaceholder');
      labelIn.autocomplete = 'off';

      const secretIn = ui.h('input', 'un-ocq-input un-ocq-input-secret');
      secretIn.type = 'password';
      secretIn.placeholder = tr('panel.keys.secretPlaceholder');
      secretIn.autocomplete = 'new-password';
      secretIn.spellcheck = false;

      const submitBtn = ui.h('button', 'un-ocq-btn-primary');
      submitBtn.type = 'submit';
      const submitLbl = ui.h('span', '', tr('panel.btn.addAndCheck'));
      submitBtn.append(svgIcon(doc, 'plus', 14), submitLbl);

      form.append(labelIn, secretIn, submitBtn);
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        void handleAddKey(labelIn, secretIn, submitBtn, submitLbl, onSuccessCloseTray);
      }, { signal: ctx.signal });
      return form;
    }

    let trayAddForm = buildAddForm(true);
    keysTray.append(trayHead, keyListBox, trayAddForm, keyMsg);

    const message = ui.msgline();
    const ticketsBox = ui.h('div', 'un-ocq-tickets');
    const footBar = ui.h('div', 'un-ocq-foot');

    root.append(bar, keysTray, message, ticketsBox, footBar);

    function showToast(text: string, tone?: 'ok' | 'bad'): void {
      if (typeof ui.toast === 'function') ui.toast(text, tone);
    }

    function setKeyNotice(text: string, bad = false): void {
      keyMsg.textContent = text;
      keyMsg.classList.toggle('bad', bad);
    }

    function applyLocaleOverlay(overlay?: Record<string, string>): void {
      const next = overlay ? { ...baseDict, ...overlay } : { ...baseDict };
      if (JSON.stringify(next) === JSON.stringify(dict)) return;
      dict = next;
      heading.textContent = tr('panel.headTitle');
      trayTitle.textContent = tr('panel.keys.title');
      trayDesc.textContent = tr('panel.keys.desc');
      refreshBtn.title = tr('panel.btn.refreshTitle');
      refreshBtn.setAttribute('aria-label', tr('panel.btn.refreshTitle'));
      trayCloseBtn.title = tr('panel.btn.collapse');
      trayCloseBtn.setAttribute('aria-label', tr('panel.btn.collapse'));
      const rebuiltSeg = makeModeSwitch();
      modeSwitch.el.replaceWith(rebuiltSeg.el);
      modeSwitch = rebuiltSeg;
      const rebuilt = buildAddForm(true);
      trayAddForm.replaceWith(rebuilt);
      trayAddForm = rebuilt;
      renderedSig = '';
      renderedKeysSig = '';
    }

    function syncTrayVisibility(): void {
      const count = snapshot?.managedKeys.length ?? 0;
      const showTray = count > 0 && keysTrayOpen;
      keysTray.hidden = !showTray;
      keysBtn.hidden = count === 0;
      keysBtn.classList.toggle('is-active', showTray);
      keysBtn.setAttribute('aria-expanded', String(showTray));
      keysBtnLbl.textContent = count > 0 ? tr('panel.btn.keysCount', { count }) : tr('panel.btn.addKey');
    }

    function applySnapshot(nextSnap: QuotaSnapshot): void {
      applyLocaleOverlay(nextSnap.localeOverlay);
      snapshot = { ...nextSnap, displayMode };
      if (nextSnap.managedKeys.length === 0) keysTrayOpen = false;
      paintAll();
    }

    async function handleAddKey(
      labelIn: HTMLInputElement,
      secretIn: HTMLInputElement,
      submitBtn: HTMLButtonElement,
      submitLbl: HTMLSpanElement,
      closeTray: boolean,
    ): Promise<void> {
      if (keySaving) return;
      const rawKey = secretIn.value.trim();
      const rawLabel = labelIn.value.trim();
      if (!rawKey) {
        if (closeTray) setKeyNotice(tr('panel.keys.pasteFirst'), true);
        else {
          message.textContent = tr('panel.keys.pasteFirst');
          message.classList.add('bad');
        }
        secretIn.focus();
        return;
      }
      keySaving = true;
      const lock = ui.disable(labelIn, secretIn, submitBtn);
      submitLbl.textContent = tr('panel.btn.saving');
      setKeyNotice('');
      message.textContent = '';
      message.classList.remove('bad');
      try {
        const nextSnap = await ctx.invoke<QuotaSnapshot>('addKey', [rawLabel, rawKey]);
        if (ctx.signal.aborted) return;
        labelIn.value = '';
        secretIn.value = '';
        if (closeTray) keysTrayOpen = false;
        editingSecret = null;
        applySnapshot(nextSnap);
        showToast(tr('panel.keys.toastAdded'), 'ok');
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        if (closeTray) setKeyNotice(text, true);
        else {
          message.textContent = text;
          message.classList.add('bad');
        }
        showToast(text, 'bad');
      } finally {
        keySaving = false;
        lock.dispose();
        if (!ctx.signal.aborted) submitLbl.textContent = tr('panel.btn.addAndCheck');
      }
    }

    async function handleUpdateKey(
      secret: string,
      label: string,
      newKey: string,
      saveBtn: HTMLButtonElement,
    ): Promise<void> {
      if (keySaving) return;
      keySaving = true;
      const lock = ui.disable(saveBtn);
      setKeyNotice('');
      try {
        const nextSnap = await ctx.invoke<QuotaSnapshot>('updateKey', [secret, label, newKey]);
        if (ctx.signal.aborted) return;
        editingSecret = null;
        renderedKeysSig = '';
        applySnapshot(nextSnap);
        showToast(newKey ? tr('panel.keys.toastUpdated') : tr('panel.keys.toastRenamed'), 'ok');
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        setKeyNotice(text, true);
        showToast(text, 'bad');
      } finally {
        keySaving = false;
        lock.dispose();
      }
    }

    async function handleRemoveKey(info: ManagedKeyInfo, rmBtn: HTMLButtonElement): Promise<void> {
      if (keySaving) return;
      let confirmed = true;
      if (typeof ui.confirm === 'function') {
        confirmed = await ui.confirm({
          title: tr('panel.keys.confirmRemoveTitle', { label: info.label }),
          body: tr('panel.keys.confirmRemoveBody', { secret: info.secret }),
          danger: true,
        });
      }
      if (!confirmed || ctx.signal.aborted) return;
      keySaving = true;
      const lock = ui.disable(rmBtn);
      setKeyNotice('');
      try {
        const nextSnap = await ctx.invoke<QuotaSnapshot>('removeKey', [info.secret]);
        if (ctx.signal.aborted) return;
        if (editingSecret === info.secret) editingSecret = null;
        renderedKeysSig = '';
        applySnapshot(nextSnap);
        showToast(tr('panel.keys.toastRemoved', { label: info.label }), 'ok');
        void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        const text = errorText(error);
        setKeyNotice(text, true);
        showToast(text, 'bad');
      } finally {
        keySaving = false;
        lock.dispose();
      }
    }

    function paintKeyList(keys: readonly ManagedKeyInfo[], force = false): void {
      const sig = `${keysSignature(keys)}#${editingSecret ?? ''}`;
      if (!force && sig === renderedKeysSig) return;
      renderedKeysSig = sig;
      keyListBox.replaceChildren();
      keyListBox.hidden = keys.length === 0;
      if (!keys.length) return;

      for (const info of keys) {
        const row = ui.h('div', 'un-ocq-key-row');
        const top = ui.h('div', 'un-ocq-key-row-top');

        const infoCol = ui.h('div', 'un-ocq-key-info');
        infoCol.append(
          ui.h('span', 'un-ocq-key-label', info.label),
          ui.h('span', 'un-ocq-key-env', info.secret),
          info.keyHint
            ? ui.h('span', 'un-ocq-mask', info.keyHint)
            : ui.h('span', 'un-ocq-key-missing', tr('panel.keys.missingVal')),
        );
        if (info.envDefault) {
          const envPill = ui.h('span', 'un-ocq-pill', tr('panel.keys.envDefaultTag'));
          envPill.dataset.tone = 'mint';
          infoCol.append(envPill);
        }

        const acts = ui.h('div', 'un-ocq-key-acts');
        const isEditing = editingSecret === info.secret;
        const editBtn = ui.h('button', 'un-ocq-mini-icon');
        editBtn.type = 'button';
        const editTip = isEditing ? tr('panel.btn.cancel') : tr('panel.btn.edit');
        editBtn.title = editTip;
        editBtn.setAttribute('aria-label', editTip);
        editBtn.append(svgIcon(doc, isEditing ? 'x' : 'pencil-simple', 14));
        editBtn.addEventListener('click', () => {
          editingSecret = isEditing ? null : info.secret;
          setKeyNotice('');
          paintKeyList(snapshot?.managedKeys ?? [], true);
        }, { signal: ctx.signal });
        acts.append(editBtn);

        if (!info.envDefault) {
          const rmBtn = ui.h('button', 'un-ocq-mini-icon is-danger');
          rmBtn.type = 'button';
          rmBtn.title = tr('panel.btn.remove');
          rmBtn.setAttribute('aria-label', tr('panel.btn.remove'));
          rmBtn.append(svgIcon(doc, 'trash', 14));
          rmBtn.addEventListener('click', () => void handleRemoveKey(info, rmBtn), { signal: ctx.signal });
          acts.append(rmBtn);
        }

        top.append(infoCol, acts);
        row.append(top);

        if (isEditing) {
          const editForm = ui.h('form', 'un-ocq-key-edit');
          const nameIn = ui.h('input', 'un-ocq-input un-ocq-input-name');
          nameIn.type = 'text';
          nameIn.maxLength = 40;
          nameIn.value = info.label;
          nameIn.placeholder = tr('panel.keys.editNamePlaceholder');

          const keyIn = ui.h('input', 'un-ocq-input un-ocq-input-secret');
          keyIn.type = 'password';
          keyIn.placeholder = tr('panel.keys.rotatePlaceholder');
          keyIn.autocomplete = 'new-password';
          keyIn.spellcheck = false;

          const saveBtn = ui.h('button', 'un-ocq-btn-primary', tr('panel.btn.save'));
          saveBtn.type = 'submit';
          editForm.append(nameIn, keyIn, saveBtn);
          editForm.addEventListener('submit', (ev) => {
            ev.preventDefault();
            void handleUpdateKey(info.secret, nameIn.value.trim(), keyIn.value.trim(), saveBtn);
          }, { signal: ctx.signal });
          row.append(editForm);
        }

        keyListBox.append(row);
      }
    }

    function setRefreshLoading(loading: boolean): void {
      refreshBtn.disabled = loading;
      refreshBtn.classList.toggle('is-loading', loading);
      refreshBtn.setAttribute('aria-busy', String(loading));
      const label = loading ? tr('panel.btn.refreshBusy') : tr('panel.btn.refreshTitle');
      refreshBtn.title = label;
      refreshBtn.setAttribute('aria-label', label);
    }

    function paintCountdowns(): void {
      const now = Date.now();
      const underOne = tr('panel.time.underOneMin');
      for (const ticket of renderedTickets) {
        for (const gauge of ticket.gauges) {
          const resetMs = Date.parse(gauge.resetsAt);
          const left = Number.isFinite(resetMs) ? resetMs - now : NaN;
          if (gauge.status === 'rate-limited') {
            gauge.resetText.textContent = Number.isFinite(left) && left > 0
              ? tr('panel.time.rateLimitedReset', { dur: formatDuration(left, underOne) })
              : tr('panel.time.rateLimited');
          } else if (!Number.isFinite(left) || left <= 0) {
            gauge.resetText.textContent = tr('panel.time.resettingSoon');
          } else {
            gauge.resetText.textContent = tr('panel.time.resetsIn', { dur: formatDuration(left, underOne) });
          }
          if (Number.isFinite(resetMs)) {
            gauge.foot.title = tr('panel.time.resetTooltip', { time: new Date(resetMs).toLocaleString() });
          }
        }
      }
    }

    function buildGauge(window: Window, resetsAt: string, status: 'ok' | 'rate-limited'): GaugeRefs {
      const el = ui.h('div', 'un-ocq-gauge');

      const head = ui.h('div', 'un-ocq-gauge-head');
      const horizonPill = ui.h('span', 'un-ocq-pill', tr(`panel.window.${window}`));
      horizonPill.dataset.tone = WINDOW_TONE[window];
      const alertTag = ui.h('span', 'un-ocq-gauge-alert');
      alertTag.hidden = true;
      head.append(horizonPill, alertTag);

      const dial = ui.h('div', 'un-ocq-dial');
      const dialSvg = svgEl(doc, 'svg', {
        class: 'un-ocq-dial-svg',
        viewBox: `0 0 ${DIAL_W} ${DIAL_H}`,
        role: 'img',
      });
      const arcTrack = svgEl(doc, 'path', { d: DIAL_ARC_PATH, class: 'un-ocq-arc-track' });
      const arcFill = svgEl(doc, 'path', {
        d: DIAL_ARC_PATH,
        class: 'un-ocq-arc-fill',
        'stroke-dasharray': DIAL_ARC_LEN.toFixed(2),
        'stroke-dashoffset': DIAL_ARC_LEN.toFixed(2),
      });
      const arcMark = svgEl(doc, 'line', { x1: 0, y1: 0, x2: 0, y2: 0, class: 'un-ocq-arc-mark' });
      const arcMarkTitle = svgEl(doc, 'title');
      arcMark.append(arcMarkTitle);
      dialSvg.append(arcTrack, arcFill, arcMark);

      const center = ui.h('div', 'un-ocq-dial-center');
      const val = ui.h('div', 'un-ocq-dial-val');
      const valNum = ui.h('span', '', '0');
      const valUnit = ui.h('span', 'un-ocq-dial-unit', '%');
      val.append(valNum, valUnit);
      const sub = ui.h('span', 'un-ocq-dial-sub');
      center.append(val, sub);
      dial.append(dialSvg, center);

      const foot = ui.h('div', 'un-ocq-gauge-foot');
      const resetText = ui.h('span');
      foot.append(svgIcon(doc, 'clock-countdown', 13), resetText);

      el.append(head, dial, foot);
      return {
        window,
        el,
        horizonPill,
        alertTag,
        dialSvg,
        arcFill,
        arcMark,
        arcMarkTitle,
        valNum,
        sub,
        foot,
        resetText,
        resetsAt,
        status,
      };
    }

    function buildTicket(source: SourceSnapshot, index: number): TicketRefs {
      const ticket = ui.h('article', 'un-ocq-ticket');
      const head = ui.h('header', 'un-ocq-ticket-head');

      const ident = ui.h('div', 'un-ocq-ident');
      const emblem = ui.h('span', 'un-ocq-emblem');
      emblem.dataset.tone = KEY_TONES[index % KEY_TONES.length]!;
      emblem.append(svgIcon(doc, 'key', 14));

      const nameEl = ui.h('span', 'un-ocq-name', source.name);
      nameEl.title = source.name;
      ident.append(emblem, nameEl);

      if (source.keyHint) {
        ident.append(ui.h('span', 'un-ocq-mask', source.keyHint));
      }
      if (source.labels.length > 1) {
        const aliases = ui.h('span', 'un-ocq-aliases');
        aliases.append(ui.h('span', 'un-ocq-alias-lbl', tr('panel.card.sharedKey')));
        for (const lbl of source.labels.slice(1)) {
          aliases.append(ui.h('span', 'un-ocq-alias-tag', lbl));
        }
        ident.append(aliases);
      }

      const meta = ui.h('div', 'un-ocq-ticket-meta');
      const statusPill = ui.h('span', 'un-ocq-state-pill');
      const statusText = ui.h('span');
      statusPill.append(ui.h('span', 'un-ocq-state-dot'), statusText);
      const timeEl = ui.h('span', 'un-ocq-clock');
      meta.append(statusPill, timeEl);

      head.append(ident, meta);
      ticket.append(head);

      let staleBanner: HTMLDivElement | null = null;
      let staleText: HTMLSpanElement | null = null;
      let errorTextEl: HTMLSpanElement | null = null;
      let trend: LedgerTrendView | null = null;
      const gauges: GaugeRefs[] = [];

      if (source.windows) {
        staleBanner = ui.h('div', 'un-ocq-stale');
        staleText = ui.h('span');
        staleBanner.append(svgIcon(doc, 'warning-circle', 15), staleText);
        staleBanner.hidden = !source.error;
        ticket.append(staleBanner);

        ticket.append(ui.h('hr', 'un-ocq-perforation'));
        const strip = ui.h('div', 'un-ocq-gauges');
        for (const window of WINDOWS) {
          const g = buildGauge(window, source.windows[window].resetsAt, source.windows[window].status);
          gauges.push(g);
          strip.append(g.el);
        }
        ticket.append(strip);

        const trendPerf = ui.h('hr', 'un-ocq-perforation');
        trend = new LedgerTrendView(doc, ui.h.bind(ui), ctx.signal, tr, zh);
        trendPerf.hidden = !source.monthly;
        ticket.append(trendPerf, trend.el);
      } else if (source.error) {
        ticket.append(ui.h('hr', 'un-ocq-perforation'));
        const errBody = ui.h('div', 'un-ocq-error-body');
        errorTextEl = ui.h('span', '', tr('panel.card.readFailed', { err: source.error }));
        errBody.append(svgIcon(doc, 'warning-circle', 16), errorTextEl);
        ticket.append(errBody);
      } else {
        ticket.append(ui.h('hr', 'un-ocq-perforation'));
        ticket.append(ui.h('div', 'un-ocq-waiting', tr('panel.card.waiting')));
      }

      return { el: ticket, statusPill, statusText, timeEl, staleBanner, staleText, errorText: errorTextEl, gauges, trend };
    }

    function updateTicket(refs: TicketRefs, source: SourceSnapshot, alertAt: number, cardIndex: number): void {
      const remAlert = clampPercent(100 - alertAt);
      if (source.readAt) {
        refs.timeEl.textContent = new Date(source.readAt).toLocaleTimeString();
        refs.timeEl.hidden = false;
      } else {
        refs.timeEl.textContent = '';
        refs.timeEl.hidden = true;
      }

      let cardStatus: CardStatus = 'idle';
      if (source.windows) {
        if (refs.staleBanner && refs.staleText) {
          refs.staleBanner.hidden = !source.error;
          refs.staleText.textContent = source.error ? tr('panel.card.staleBanner', { err: source.error }) : '';
        }

        const showRemaining = displayMode === 'remaining';
        const severities: Severity[] = [];
        for (const gauge of refs.gauges) {
          const state = source.windows[gauge.window];
          const used = clampPercent(state.percent);
          const left = clampPercent(100 - used);
          const sev = severityOf(used, alertAt, state.status);
          severities.push(sev);

          gauge.resetsAt = state.resetsAt;
          gauge.status = state.status;
          gauge.el.className = `un-ocq-gauge is-${sev}`;

          const primary = showRemaining ? left : used;
          gauge.valNum.textContent = formatPercent(primary);
          gauge.sub.textContent = showRemaining
            ? tr('panel.gauge.subUsed', { pct: formatPercent(used) })
            : tr('panel.gauge.subRemaining', { pct: formatPercent(left) });

          if (sev === 'limit') {
            gauge.alertTag.textContent = tr('panel.gauge.badgeLimit');
            gauge.alertTag.hidden = false;
          } else if (sev === 'warn') {
            gauge.alertTag.textContent = tr('panel.gauge.badgeWarn');
            gauge.alertTag.hidden = false;
          } else {
            gauge.alertTag.hidden = true;
          }

          const offset = DIAL_ARC_LEN * (1 - primary / 100);
          gauge.arcFill.setAttribute('stroke-dashoffset', offset.toFixed(2));
          gauge.arcFill.style.opacity = primary > 0 ? '1' : '0';

          const markPct = showRemaining ? remAlert : clampPercent(alertAt);
          const markDeg = DIAL_START_DEG + (markPct / 100) * DIAL_SWEEP_DEG;
          const [mx1, my1] = polarPoint(DIAL_CX, DIAL_CY, DIAL_R - 6.5, markDeg);
          const [mx2, my2] = polarPoint(DIAL_CX, DIAL_CY, DIAL_R + 6.5, markDeg);
          gauge.arcMark.setAttribute('x1', mx1.toFixed(2));
          gauge.arcMark.setAttribute('y1', my1.toFixed(2));
          gauge.arcMark.setAttribute('x2', mx2.toFixed(2));
          gauge.arcMark.setAttribute('y2', my2.toFixed(2));
          gauge.arcMarkTitle.textContent = tr('panel.gauge.alertMark', { alertAt, remAlert });

          gauge.dialSvg.setAttribute(
            'aria-label',
            tr('panel.gauge.aria', {
              window: tr(`panel.window.${gauge.window}`),
              metric: showRemaining ? tr('panel.mode.remaining') : tr('panel.mode.used'),
              pct: formatPercent(primary),
            }),
          );
        }

        const trendPerf = refs.trend?.el.previousElementSibling;
        if (trendPerf instanceof HTMLElement) trendPerf.hidden = !source.monthly;
        refs.trend?.update(source.monthly, displayMode, cardIndex);
        cardStatus = source.error ? 'error' : worstSeverity(severities);
      } else if (source.error) {
        cardStatus = 'error';
        if (refs.errorText) refs.errorText.textContent = tr('panel.card.readFailed', { err: source.error });
      }

      refs.el.className = `un-ocq-ticket is-${cardStatus}`;
      refs.statusPill.className = `un-ocq-state-pill is-${cardStatus}`;
      refs.statusText.textContent = source.windows && source.error
        ? tr('panel.status.cachedFailed')
        : tr(`panel.status.${cardStatus}`);
    }

    function paintHeaderPill(snap: QuotaSnapshot): void {
      const keys = snap.sources.length;
      const slots = snap.managedKeys.length;
      if (keys > 1 && slots > keys) {
        headPill.textContent = tr('panel.headBadge.dedup', { slots, keys });
        headPill.hidden = false;
      } else if (keys > 1) {
        headPill.textContent = tr('panel.headBadge.keys', { keys });
        headPill.hidden = false;
      } else if (keys === 1 && slots > 1) {
        headPill.textContent = tr('panel.headBadge.sharedSingle', { slots });
        headPill.hidden = false;
      } else {
        headPill.hidden = true;
      }
    }

    function paintFooter(snap: QuotaSnapshot): void {
      footBar.replaceChildren();
      const latest = snap.sources
        .map((source) => source.readAt)
        .filter((value): value is string => Boolean(value))
        .sort()
        .at(-1);

      const rem = clampPercent(100 - snap.alertAt);
      const items = [
        latest ? tr('panel.footer.lastRead', { time: new Date(latest).toLocaleTimeString() }) : tr('panel.footer.noData'),
        tr('panel.footer.pollEvery', { min: snap.pollMinutes }),
        tr('panel.footer.retainDays', { days: snap.retainDays ?? 35 }),
        displayMode === 'remaining'
          ? tr('panel.footer.alertRemaining', { rem })
          : tr('panel.footer.alertUsed', { alertAt: snap.alertAt }),
      ];
      items.forEach((item, index) => {
        if (index > 0) footBar.append(ui.h('span', 'un-ocq-foot-sep', '·'));
        footBar.append(ui.h('span', '', item));
      });
    }

    function paintEmpty(snap: QuotaSnapshot): void {
      const emptySig = snap.gateway ? '__empty_nokey__' : '__empty_nogw__';
      if (renderedSig === emptySig) return;
      renderedSig = emptySig;
      renderedTickets = [];
      ticketsBox.replaceChildren();

      const empty = ui.h('section', 'un-ocq-empty');
      const head = ui.h('div', 'un-ocq-empty-head');
      const ico = ui.h('div', 'un-ocq-empty-ico');
      const textWrap = ui.h('div');

      if (!snap.gateway) {
        ico.append(svgIcon(doc, 'warning-circle', 18));
        textWrap.append(
          ui.h('h4', 'un-ocq-empty-title', tr('panel.empty.invalidGatewayTitle')),
          ui.h('p', 'un-ocq-empty-desc', tr('panel.empty.invalidGatewayDesc')),
        );
        head.append(ico, textWrap);
        empty.append(head);
      } else {
        ico.append(svgIcon(doc, 'key', 18));
        textWrap.append(
          ui.h('h4', 'un-ocq-empty-title', tr('panel.empty.noKeysTitle')),
          ui.h('p', 'un-ocq-empty-desc', tr('panel.empty.noKeysDesc')),
        );
        head.append(ico, textWrap);
        empty.append(head, buildAddForm(false));
      }

      ticketsBox.append(empty);
    }

    function paintAll(): void {
      if (!snapshot) return;
      syncTrayVisibility();
      paintKeyList(snapshot.managedKeys);
      paintHeaderPill(snapshot);

      const { sources, alertAt } = snapshot;
      if (!sources.length) {
        paintEmpty(snapshot);
        footBar.replaceChildren();
        return;
      }

      const sig = structureSignature(sources);
      if (sig !== renderedSig) {
        renderedSig = sig;
        renderedTickets = sources.map((source, index) => buildTicket(source, index));
        ticketsBox.replaceChildren(...renderedTickets.map((refs) => refs.el));
      }

      for (let i = 0; i < sources.length; i += 1) {
        updateTicket(renderedTickets[i]!, sources[i]!, alertAt, i);
      }
      paintCountdowns();
      paintFooter(snapshot);
    }

    async function switchDisplayMode(next: DisplayMode): Promise<void> {
      const epoch = ++modeEpoch;
      displayMode = next;
      ctx.memo.set('displayMode', next);
      modeSwitch.setValue(next);
      if (snapshot) {
        snapshot = { ...snapshot, displayMode: next };
        paintAll();
      }
      try {
        try {
          await ctx.setConfig(CONFIG_GROUP_ID, { [DISPLAY_MODE_KEY]: next });
        } catch {
          await ctx.invoke<QuotaSnapshot>('mode', [next]);
        }
        if (ctx.signal.aborted || epoch !== modeEpoch) return;
        await ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted) return;
        message.textContent = errorText(error);
        message.classList.add('bad');
      }
    }

    async function load(method: 'state' | 'read'): Promise<void> {
      const seq = ++loadSeq;
      const epochAtStart = modeEpoch;
      if (method === 'read') setRefreshLoading(true);
      message.classList.remove('bad');
      try {
        const nextSnap = await ctx.invoke<QuotaSnapshot>(method);
        if (ctx.signal.aborted || seq !== loadSeq) return;
        if (epochAtStart === modeEpoch && (nextSnap.displayMode === 'used' || nextSnap.displayMode === 'remaining')) {
          displayMode = nextSnap.displayMode;
          ctx.memo.set('displayMode', displayMode);
          modeSwitch.setValue(displayMode);
        }
        applySnapshot(nextSnap);
        message.textContent = '';
        if (method === 'read') void ctx.refresh();
      } catch (error) {
        if (ctx.signal.aborted || seq !== loadSeq) return;
        message.textContent = errorText(error);
        message.classList.add('bad');
      } finally {
        if (!ctx.signal.aborted && method === 'read') setRefreshLoading(false);
      }
    }

    void load('state');
    ctx.interval(() => void load('state'), 15_000);
    ctx.interval(paintCountdowns, 1_000);
  },
};

export default { panels: { [QUOTA_PANEL]: quotaPanel } } satisfies WebUiClientBundle;
