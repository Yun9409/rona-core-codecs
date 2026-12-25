import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatInlineMarkdownHtml,
  formatBlockMarkdownHtml,
  processRisuDisplayContent,
} from '../dist/index.js';

test('한국어 조사가 바로 이어지는 기울임 구문 처리', () => {
  assert.equal(
    formatInlineMarkdownHtml('*고개를 끄덕인다*며', true),
    '<em>고개를 끄덕인다</em>며'
  );
  const res = processRisuDisplayContent('*고개를 끄덕인다*며', undefined, [], '사용자');
  assert.equal(res.html, '<p><em>고개를 끄덕인다</em>며</p>');
});

test('따옴표 인접 기울임 구문 처리', () => {
  assert.equal(
    formatInlineMarkdownHtml('"*작게 속삭인다*"', false),
    '"<em>작게 속삭인다</em>"'
  );
  assert.equal(
    formatInlineMarkdownHtml("*'속마음'*", false),
    "<em>'속마음'</em>"
  );
  const res = processRisuDisplayContent('"*작게 속삭인다*"', undefined, [], '사용자');
  assert.equal(res.html, '<p>&quot;<em>작게 속삭인다</em>&quot;</p>');
});

test('굵은 글씨와 기울임 중첩 처리', () => {
  assert.equal(
    formatInlineMarkdownHtml('**아주 *중요한* 약속**', true),
    '<strong>아주 <em>중요한</em> 약속</strong>'
  );
  assert.equal(
    formatInlineMarkdownHtml('**강조 속 *기울임***', true),
    '<strong>강조 속 <em>기울임</em></strong>'
  );
  assert.equal(
    formatInlineMarkdownHtml('*지문 속 **강조***', true),
    '<em>지문 속 <strong>강조</strong></em>'
  );
  assert.equal(
    formatInlineMarkdownHtml('***굵고 기울임***', true),
    '<strong><em>굵고 기울임</em></strong>'
  );
});

test('문단 내 단일 줄바꿈을 가로지르는 기울임·굵은 글씨 처리', () => {
  assert.equal(
    formatBlockMarkdownHtml('*첫 줄 지문\n둘째 줄 지문*', true),
    '<p><em>첫 줄 지문<br />둘째 줄 지문</em></p>'
  );
  const res = processRisuDisplayContent('*첫 줄 지문\n둘째 줄 지문*', undefined, [], '사용자');
  assert.equal(res.html, '<p><em>첫 줄 지문<br />둘째 줄 지문</em></p>');
});

test('수식 공백 패턴 및 인라인 코드 보호', () => {
  assert.equal(formatInlineMarkdownHtml('3 * 4 = 12', true), '3 * 4 = 12');
  assert.equal(formatInlineMarkdownHtml('a * b * c', true), 'a * b * c');
  assert.equal(
    formatInlineMarkdownHtml('`*기울임 아님*` *기울임*', false),
    '<code class="kora-md-code">*기울임 아님*</code> <em>기울임</em>'
  );
  assert.equal(
    formatInlineMarkdownHtml('__굵게__ ~~취소~~', true),
    '<strong>굵게</strong> <del>취소</del>'
  );
});
