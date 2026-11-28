import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysIso,
  buildMyBookingUrl,
  buildOfficialBookingUrl,
  calculateNights,
  formatDotDate,
} from './booking';
import { LANGUAGES } from '../data/hotel';

test('calculateNights returns accurate night count and guards invalid ranges', () => {
  assert.equal(calculateNights('2026-11-30', '2026-12-01'), 1);
  assert.equal(calculateNights('2026-11-30', '2026-12-04'), 4);
  assert.equal(calculateNights('2026-12-05', '2026-12-01'), 1);
});

test('formatDotDate converts ISO date to DD.MM.YYYY', () => {
  assert.equal(formatDotDate('2026-11-30'), '30.11.2026');
  assert.equal(formatDotDate('2026-12-01'), '01.12.2026');
});

test('addDaysIso advances ISO calendar dates properly', () => {
  assert.equal(addDaysIso('2026-11-30', 1), '2026-12-01');
  assert.equal(addDaysIso('2026-11-30', 3), '2026-12-03');
});

test('buildOfficialBookingUrl produces valid Qasr official booking link', () => {
  const url = buildOfficialBookingUrl({
    checkIn: '2026-11-30',
    checkOut: '2026-12-02',
    adults: 2,
    children: 0,
    lang: 'uz',
  });
  assert.ok(url.startsWith('https://qasrhotelkokand.uz/booking/?'));
  assert.ok(url.includes('be-lng=uz'));
  assert.ok(url.includes('be-nights=2'));
  assert.ok(url.includes('be-date=2026-11-30'));
  assert.ok(url.includes('be-adults=2'));
});

test('buildMyBookingUrl produces valid MyBooking.uz link with DD.MM.YYYY dates', () => {
  const url = buildMyBookingUrl({
    checkIn: '2026-11-30',
    checkOut: '2026-12-01',
    adults: 2,
    children: 1,
    lang: 'en',
  });
  assert.ok(url.startsWith('https://mybooking.uz/en/hotels-landing?'));
  assert.ok(url.includes('hotel_id=11f4af6f-c6ea-42f3-8a9c-669c953d8c36'));
  assert.ok(url.includes('checkin=30.11.2026'));
  assert.ok(url.includes('checkout=01.12.2026'));
  assert.ok(url.includes('children=1'));
});

test('all 18 requested languages are configured uniquely', () => {
  assert.equal(LANGUAGES.length, 18);
  const codes = new Set(LANGUAGES.map((l) => l.code));
  assert.equal(codes.size, 18);
});
