import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ThumbsUp, ThumbsDown, MessageCircle, User, Verified, Image, Camera } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { ProductReview } from '../utils/productData';

interface CustomerReviewsProps {
  reviews: ProductReview[];
  rating: number;
  reviewCount: number;
  productId: string;
  onAddReview?: (review: Omit<ProductReview, 'id' | 'date'>) => void;
}

export function CustomerReviews({ reviews, rating, reviewCount, productId, onAddReview }: CustomerReviewsProps) {
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    comment: '',
    userName: '',
    images: [] as string[]
  });

  // Calculate rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => {
    const count = reviews.filter(review => Math.floor(review.rating) === rating).length;
    const percentage = reviewCount > 0 ? (count / reviewCount) * 100 : 0;
    return { rating, count, percentage };
  });

  const handleSubmitReview = () => {
    if (onAddReview) {
      onAddReview({
        userId: 'current-user',
        userName: reviewForm.userName || 'Anonymous',
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment,
        images: reviewForm.images,
        verified: false,
        helpful: 0
      });
    }
    setReviewForm({ rating: 5, title: '', comment: '', userName: '', images: [] });
    setShowWriteReview(false);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'highest':
        return b.rating - a.rating;
      case 'lowest':
        return a.rating - b.rating;
      case 'helpful':
        return b.helpful - a.helpful;
      default:
        return 0;
    }
  });

  const filteredReviews = sortedReviews.filter(review => {
    if (filterBy === 'all') return true;
    if (filterBy === 'verified') return review.verified;
    if (filterBy === 'with-images') return review.images && review.images.length > 0;
    return Math.floor(review.rating) === parseInt(filterBy);
  });

  return (
    <div className="space-y-6">
      {/* Reviews Overview */}
      <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold text-[#8B4513]">{rating.toFixed(1)}</div>
              <div>
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < Math.floor(rating) ? 'fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600">Based on {reviewCount} reviews</p>
              </div>
            </div>
            <Button
              onClick={() => setShowWriteReview(true)}
              className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white w-full lg:w-auto"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Write a Review
            </Button>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map(({ rating: stars, count, percentage }) => (
              <div key={stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm">{stars}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <Progress value={percentage} className="flex-1 h-2" />
                <span className="text-sm text-gray-600 w-12">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Write Review Modal */}
      <AnimatePresence>
        {showWriteReview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#8B4513] mb-6">Write a Review</h3>
                
                <div className="space-y-4">
                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                          className="p-1"
                        >
                          <Star 
                            className={`h-6 w-6 ${star <= reviewForm.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <Input
                      value={reviewForm.userName}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, userName: e.target.value }))}
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Review Title</label>
                    <Input
                      value={reviewForm.title}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Summarize your review"
                    />
                  </div>

                  {/* Comment */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Review</label>
                    <Textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                      placeholder="Share your experience with this product"
                      rows={4}
                    />
                  </div>

                  {/* Photo Upload */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Add Photos (Optional)</label>
                    <Button variant="outline" className="w-full border-dashed">
                      <Camera className="h-4 w-4 mr-2" />
                      Upload Photos
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    onClick={() => setShowWriteReview(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitReview}
                    className="flex-1 bg-[#8B4513] hover:bg-[#8B4513]/90 text-white"
                    disabled={!reviewForm.title || !reviewForm.comment}
                  >
                    Submit Review
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters and Sorting */}
      {reviews.length > 0 && (
        <Card className="p-4 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterBy === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterBy('all')}
                className={filterBy === 'all' ? 'bg-[#8B4513]' : 'border-[#8B4513] text-[#8B4513]'}
              >
                All ({reviews.length})
              </Button>
              <Button
                variant={filterBy === 'verified' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterBy('verified')}
                className={filterBy === 'verified' ? 'bg-[#8B4513]' : 'border-[#8B4513] text-[#8B4513]'}
              >
                Verified
              </Button>
              {[5, 4, 3, 2, 1].map(rating => (
                <Button
                  key={rating}
                  variant={filterBy === rating.toString() ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterBy(rating.toString())}
                  className={filterBy === rating.toString() ? 'bg-[#8B4513]' : 'border-[#8B4513] text-[#8B4513]'}
                >
                  {rating} ⭐
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 border border-[#8B4513]/30 rounded text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rating</option>
                <option value="lowest">Lowest Rating</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center flex-shrink-0">
                  {review.userAvatar ? (
                    <img src={review.userAvatar} alt={review.userName} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User className="h-6 w-6 text-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <h4 className="font-medium text-gray-900">{review.userName}</h4>
                    {review.verified && (
                      <Badge className="bg-green-100 text-green-700 text-xs">
                        <Verified className="h-3 w-3 mr-1" />
                        Verified Purchase
                      </Badge>
                    )}
                    <span className="text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < Math.floor(review.rating) ? 'fill-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{review.rating}/5</span>
                  </div>

                  {/* Title */}
                  <h5 className="font-medium text-gray-900 mb-2">{review.title}</h5>

                  {/* Comment */}
                  <p className="text-gray-600 mb-4">{review.comment}</p>

                  {/* Images */}
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 mb-4">
                      {review.images.map((image, imgIndex) => (
                        <img
                          key={imgIndex}
                          src={image}
                          alt={`Review image ${imgIndex + 1}`}
                          className="w-16 h-16 object-cover rounded border"
                        />
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#8B4513]">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      Helpful ({review.helpful})
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#8B4513]">
                      <ThumbsDown className="h-4 w-4 mr-1" />
                      Not Helpful
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredReviews.length === 0 && reviews.length > 0 && (
        <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
          <p className="text-gray-500">No reviews match your current filters.</p>
          <Button
            onClick={() => setFilterBy('all')}
            variant="outline"
            className="mt-4 border-[#8B4513] text-[#8B4513]"
          >
            View All Reviews
          </Button>
        </Card>
      )}

      {reviews.length === 0 && (
        <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
          <MessageCircle className="h-12 w-12 text-[#8B4513]/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#8B4513] mb-2">No Reviews Yet</h3>
          <p className="text-gray-500 mb-4">Be the first to review this product!</p>
          <Button
            onClick={() => setShowWriteReview(true)}
            className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white"
          >
            Write the First Review
          </Button>
        </Card>
      )}
    </div>
  );
}