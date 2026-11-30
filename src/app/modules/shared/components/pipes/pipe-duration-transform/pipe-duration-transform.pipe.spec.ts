import { PipeDurationTransformPipe } from './pipe-duration-transform.pipe'

describe('PipeDurationTransformPipe', () => {
  let pipe: PipeDurationTransformPipe

  beforeEach(() => {
    pipe = new PipeDurationTransformPipe()
  })

  it('create an instance', () => {
    expect(pipe).toBeTruthy()
  })

  it('should return empty string for zero or negative durations', () => {
    expect(pipe.transform(0, 'hms')).toBe('')
    expect(pipe.transform(-10, 'hour')).toBe('')
  })

  it('should format "hms" type', () => {
    expect(pipe.transform(3725, 'hms')).toBe('1h 2m')
    expect(pipe.transform(65, 'hms')).toBe('1m 5s')
    expect(pipe.transform(45, 'hms')).toBe('45s')
  })

  it('should format "HMS" type', () => {
    expect(pipe.transform(3660, 'HMS')).toBe('1Hour(s) 1Minutes')
    expect(pipe.transform(125, 'HMS')).toBe('2Minutes 5Seconds')
  })

  it('should format "hour" type', () => {
    expect(pipe.transform(1800, 'hour')).toBe('less than an hour')
    expect(pipe.transform(3600, 'hour')).toBe('1 hour')
    expect(pipe.transform(7200, 'hour')).toBe('2 hours')
  })

  it('should format "time24" type using default duration', () => {
    expect(pipe.transform(60, 'time24')).toBe(' 1 m : 00 s')
    expect(pipe.transform(3725, 'time24')).toBe(' 1 h :  2 m :  5 s')
  })
})
