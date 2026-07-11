const {src, dest, watch, series} = require('gulp')
const sass = require('gulp-sass')(require('sass'))

function buildStyles() {
  return src('xavorion/**/*.scss')
    .pipe(sass())
    .pipe(dest('assets/'))
}

function watchTask() {
  watch(['xavorion/**/*.scss'], buildStyles)
}

exports.default = series(buildStyles,watchTask)