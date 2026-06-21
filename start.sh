#!/bin/sh

set -e

echo "Installing dependencies..."
npm ci

echo "Generating Prisma Client..."
npm run prisma:generate

echo "Running migrations..."
npm run prisma:migrate:deploy

echo "Building application..."
npm run build

echo "Starting server..."
npm run start
