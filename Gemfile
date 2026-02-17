# frozen_string_literal: true

source "https://rubygems.org"


gem "rake"
gem "jekyll"
gem "rouge"
gem "jekyll-feed"
gem "jekyll-seo-tag"
gem "jekyll-sitemap"

# 没有把这些 gem 放进 development 组
# 因为在生成 Gemfile.lock 时没有设置 `BUNDLE_WITHOUT` 环境变量
# 导致某些环境中会因为缺失这些依赖而无法正常安装
gem "minitest"
gem "html-proofer"
gem "validate-website", "~> 1.6"

# Jekyll 运行所必需的依赖（Ruby 3.4+）
gem "csv"
gem "base64"
gem "logger"